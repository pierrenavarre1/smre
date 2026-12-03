import {NextRequest,NextResponse} from 'next/server';
import {isAdmin} from '../../../lib/admin-auth';
import {getListings} from '../../../lib/listings';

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

function listingAddressIndex(listings:Awaited<ReturnType<typeof getListings>>){
 const index=new Map<string,string>();
 const add=(value:unknown,address:string)=>{
  if(typeof value!=='string'||!value.trim())return;
  const key=value.trim().toLowerCase();
  index.set(key,address);
  if(key.includes(':'))index.set(key.split(':').pop()!,address);
 };
 for(const listing of listings){
  const street=[listing.StreetNumber,listing.StreetName].filter(Boolean).join(' ').trim();
  if(!street)continue;
  const address=[street,listing.City].filter(Boolean).join(', ');
  add(listing.ListingId,address);
  add(listing.ListingKey,address);
  add(listing.MLSNumber,address);
  const source=listing.MlsSource==='FHAR MLS'?'flinthills':'sunflower';
  add(source+':'+listing.ListingId,address);
  if(listing.MLSNumber)add(source+':'+listing.MLSNumber,address);
 }
 return index;
}

function addListingAddresses(input:any,index:Map<string,string>):any{
 if(!input)return input;
 const attach=(row:any)=>{
  if(!row||typeof row!=='object')return row;
  const candidates=[...(Array.isArray(row.keys)?row.keys:[]),row.key,row.listingId,row.eventData?.listingId,row.value]
   .filter((value):value is string=>typeof value==='string');
  for(const candidate of candidates){
   const key=candidate.trim().toLowerCase();
   const address=index.get(key)||index.get(key.includes(':')?key.split(':').pop()!:key);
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
  const [total,byDay,byPage,byReferrer,byDevice,byCountry,byBrowser,byOs,byEvents,byListingViews,byListingAddresses,byPropertySearches,byLeadEvents]=await Promise.all([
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
   optionalQuery('events/aggregate',scoped({...range,by:'eventData/street',filter:"eventName eq 'Listing View'",limit:'50'})),
   optionalQuery('events/aggregate',scoped({...range,by:'eventData/propertyType',filter:"eventName eq 'Property Search'",limit:'30'})),
   optionalQuery('events/aggregate',scoped({...range,by:'eventData/inquiryType',filter:"eventName eq 'Lead Submission'",limit:'20'}))
  ]);
  const listings=byListingViews?await getListings():[];
  const addressedListingViews=addListingAddresses(byListingViews,listingAddressIndex(listings));
  const addressRows=Array.isArray(byListingAddresses?.data)?byListingAddresses.data:Array.isArray(byListingAddresses?.rows)?byListingAddresses.rows:Array.isArray(byListingAddresses)?byListingAddresses:[];
  const addressById=new Map<string,string>();
  for(const row of addressRows){
   const address=String(row?.key??row?.street??row?.value??'').trim();
   const id=String(row?.listingId??row?.listingID??'').trim();
   if(id&&address)addressById.set(id.toLowerCase(),address);
  }
  const withDirectAddresses=(()=>{
   const input=addressedListingViews;
   const attach=(row:any)=>{
    if(!row||typeof row!=='object')return row;
    const direct=row.eventData?.street??row.street??row.listingAddress;
    if(typeof direct==='string'&&direct.trim())return {...row,listingAddress:[direct,row.eventData?.city??row.city].filter(Boolean).join(', ')};
    const id=String(row.key??row.listingId??'').trim().toLowerCase();
    const address=addressById.get(id);
    return address?{...row,listingAddress:address}:row;
   };
   if(Array.isArray(input?.data))return {...input,data:input.data.map(attach)};
   if(Array.isArray(input?.rows))return {...input,rows:input.rows.map(attach)};
   if(Array.isArray(input))return input.map(attach);
   return input;
  })();
  return NextResponse.json({configured:true,days,environment,leadForwardingConfigured:Boolean(process.env.FUB_API_KEY&&process.env.FUB_SYSTEM_KEY),total,byDay,byPage,byReferrer,byDevice,byCountry,byBrowser,byOs,byEvents,byListingViews:withDirectAddresses,byPropertySearches,byLeadEvents,customEventsAvailable:Boolean(byEvents||byListingViews||byPropertySearches||byLeadEvents),geographyNote:'Vercel Web Analytics API currently reports country, not city or state.'});
 }catch(error){
  console.error('Analytics query failed:',error);
  const detail=error instanceof Error?error.message:'Unknown analytics error';
  return NextResponse.json({error:'Unable to load analytics data.',detail},{status:502});
 }
}
