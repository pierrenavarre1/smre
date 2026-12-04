import {NextRequest,NextResponse} from 'next/server';
import {isAdmin} from '../../../lib/admin-auth';
import {getListings} from '../../../lib/listings';
import {fetchMLSGridLiveListing} from '../../../lib/mlsgrid';

export const dynamic='force-dynamic';

const PROJECT_ID=process.env.VERCEL_PROJECT_ID||'prj_a77otCgDgvzF3yZxtLHXtmeONdxs';
const TEAM_ID=process.env.VERCEL_TEAM_ID||'team_1N4WZIDBxwrALlqvIK3A1MXo';

function apiUrl(path:string,params:Record<string,string>){
 const u=new URL('https://api.vercel.com/v1/query/web-analytics/'+path);
 Object.entries(params).forEach(([k,v])=>u.searchParams.set(k,v));
 return u;
}

async function query(path:string,params:Record<string,string>){
 const token=process.env.VERCEL_ANALYTICS_TOKEN;
 if(!token) return null;
 const response=await fetch(apiUrl(path,{projectId:PROJECT_ID,teamId:TEAM_ID,...params}),{
  headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
  cache:'no-store'
 });
 const body=await response.text();
 if(!response.ok){
  const detail=body.slice(0,1200);
  throw new Error(`Vercel Analytics ${path} returned HTTP ${response.status}: ${detail}`);
 }
 try{return JSON.parse(body)}catch{return {raw:body}}
}

async function optionalQuery(path:string,params:Record<string,string>){try{return await query(path,params)}catch(error){console.warn('Optional analytics dimension unavailable:',path,error);return null}}

function normalizeListingId(value:unknown){
 if(typeof value!=='string')return '';
 return value.trim().toLowerCase()
  .replace(/^(sunflower|flinthills):/,'')
  .replace(/^(sun|fhr)_?/,'')
  .replace(/[^a-z0-9]/g,'');
}

function listingAddressIndex(listings:Awaited<ReturnType<typeof getListings>>){
 const index=new Map<string,string>();
 for(const listing of listings){
  const street=[listing.StreetNumber,listing.StreetName].filter(Boolean).join(' ').trim();
  if(!street)continue;
  const address=[street,listing.City].filter(Boolean).join(', ');
  for(const id of [listing.ListingId,listing.ListingKey,listing.MLSNumber]){
   const key=normalizeListingId(id);
   if(key)index.set(key,address);
  }
 }
 return index;
}

function addListingAddresses(input:any,index:Map<string,string>):any{
 if(!input)return input;
 const attach=(row:any)=>{
  if(!row||typeof row!=='object')return row;
  if(typeof row.listingAddress==='string'&&row.listingAddress.trim())return row;
  const candidates=[
   ...(Array.isArray(row.keys)?row.keys:[]),
   row.key,row.listingId,row.eventData?.listingId,row.eventData?.mlsNumber,
   row.mlsNumber,row.value
  ];
  for(const candidate of candidates){
   const key=normalizeListingId(candidate);
   const address=key?index.get(key):undefined;
   if(address)return {...row,listingAddress:address};
  }
  return row;
 };
 if(Array.isArray(input))return input.map(attach);
 if(Array.isArray(input.data))return {...input,data:input.data.map(attach)};
 if(Array.isArray(input.rows))return {...input,rows:input.rows.map(attach)};
 if(Array.isArray(input.results))return {...input,results:input.results.map(attach)};
 return input;
}


function analyticsRows(input:any):any[]{
 if(!input)return [];
 const value=input.data??input.rows??input.results??input;
 if(Array.isArray(value))return value;
 if(value&&typeof value==='object')return Object.entries(value).map(([key,v])=>typeof v==='number'?{key,value:v}:{key,...(v as object)});
 return [];
}

function analyticsListingId(row:any):string{
 const values=[row?.key,row?.keys,row?.listingId,row?.eventData?.listingId,row?.eventData?.mlsNumber,row?.mlsNumber,row?.['eventData/listingId']];
 const flatten=(value:any):string[]=>{
  if(typeof value==='string')return [value];
  if(Array.isArray(value))return value.flatMap(flatten);
  if(value&&typeof value==='object')return Object.values(value).flatMap(flatten);
  return [];
 };
 for(const value of values){
  const match=flatten(value).find(item=>/^(sunflower|flinthills):/i.test(item.trim()));
  if(match)return match.trim();
 }
 return '';
}

async function resolveMissingListingAddresses(input:any):Promise<any>{
 const indexable=analyticsRows(input);
 const resolved=new Map<string,string>();
 const candidates=[...new Set(indexable.map(analyticsListingId).filter(Boolean))];
 // Resolve only the listings actually shown in the ranking. This queries the
 // source MLS record directly, so it does not depend on the preview Blob cache.
 for(const id of candidates.slice(0,20)){
  try{
   const listing=await fetchMLSGridLiveListing(id);
   if(!listing)continue;
   const street=[listing.StreetNumber,listing.StreetName].filter(Boolean).join(' ').trim();
   if(street)resolved.set(id.toLowerCase(),[street,listing.City].filter(Boolean).join(', '));
  }catch(error){
   console.warn('Unable to resolve analytics listing address:',id,error instanceof Error?error.message:error);
  }
 }
 const attach=(row:any,idHint='')=>{
  if(!row||typeof row!=='object')return row;
  if(typeof row.listingAddress==='string'&&row.listingAddress.trim())return row;
  const id=analyticsListingId(row)||idHint;
  const address=id?resolved.get(id.toLowerCase()):undefined;
  return address?{...row,listingAddress:address}:row;
 };
 const attachCollection=(collection:any)=>{
  if(Array.isArray(collection))return collection.map(row=>attach(row));
  if(collection&&typeof collection==='object')return Object.fromEntries(Object.entries(collection).map(([key,row])=>[key,attach(row,key)]));
  return collection;
 };
 if(Array.isArray(input))return input.map(row=>attach(row));
 if(input&&typeof input==='object'){
  if(input.data!==undefined)return {...input,data:attachCollection(input.data)};
  if(input.rows!==undefined)return {...input,rows:attachCollection(input.rows)};
  if(input.results!==undefined)return {...input,results:attachCollection(input.results)};
  return attachCollection(input);
 }
 return input;
}

export async function GET(request:NextRequest){
 if(!(await isAdmin())) return NextResponse.json({error:'Unauthorized'},{status:401});
 if(!process.env.VERCEL_ANALYTICS_TOKEN) return NextResponse.json({configured:false});
 const days=Math.min(90,Math.max(1,Number(request.nextUrl.searchParams.get('days')||30)));
 const until=new Date().toISOString().slice(0,10);
 const since=new Date(Date.now()-days*86400000).toISOString().slice(0,10);
 const range={since,until};
 const requestedEnvironment=request.nextUrl.searchParams.get('environment');
 const environment=requestedEnvironment==='preview'?'preview':'production';
 const scoped=(params:Record<string,string>)=>{
  const existing=params.filter;
  return {...params,filter:`environment eq '${environment}'${existing?` and (${existing})`:''}`};
 };
 try{
  const [total,byDay,byPage,byReferrer,byDevice,byCountry,byBrowser,byOs,byEvents,byListingViews,byPropertySearches,byLeadEvents]=await Promise.all([
   environment==='preview'
    ? query('visits/aggregate',scoped({...range,by:'environment',limit:'2'}))
    : query('visits/count',range),
   query('visits/aggregate',scoped({...range,by:'day',limit:'100'})),
   query('visits/aggregate',scoped({...range,by:'requestPath',limit:'100'})),
   query('visits/aggregate',scoped({...range,by:'referrerHostname',limit:'100'})),
   query('visits/aggregate',scoped({...range,by:'deviceType',limit:'20'})),
   query('visits/aggregate',scoped({...range,by:'country',limit:'50'})),
   optionalQuery('visits/aggregate',scoped({...range,by:'browserName',limit:'20'})),
   optionalQuery('visits/aggregate',scoped({...range,by:'osName',limit:'20'})),
   optionalQuery('events/aggregate',scoped({...range,by:'eventName',limit:'30'})),
   optionalQuery('events/aggregate',scoped({...range,by:'eventData/listingId',filter:"eventName eq 'Listing View'",limit:'50'})),
   optionalQuery('events/aggregate',scoped({...range,by:'eventData/propertyType',filter:"eventName eq 'Property Search'",limit:'30'})),
   optionalQuery('events/aggregate',scoped({...range,by:'eventData/inquiryType',filter:"eventName eq 'Lead Submission'",limit:'20'}))
  ]);
  const listings=byListingViews?await getListings():[];
  const addressedListingViews=addListingAddresses(byListingViews,listingAddressIndex(listings));
  const withDirectAddresses=await resolveMissingListingAddresses(addressedListingViews);
  return NextResponse.json({configured:true,days,environment,leadForwardingConfigured:Boolean(process.env.FUB_API_KEY&&process.env.FUB_SYSTEM_KEY),total,byDay,byPage,byReferrer,byDevice,byCountry,byBrowser,byOs,byEvents,byListingViews:withDirectAddresses,byPropertySearches,byLeadEvents,customEventsAvailable:Boolean(byEvents||byListingViews||byPropertySearches||byLeadEvents),geographyNote:'Vercel Web Analytics API currently reports country, not city or state.'});
 }catch(error){
  console.error('Analytics query failed:',error);
  const detail=error instanceof Error?error.message:'Unknown analytics error';
  return NextResponse.json({error:'Unable to load analytics data.',detail},{status:502});
 }
}
