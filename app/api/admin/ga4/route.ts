import {NextRequest,NextResponse} from 'next/server';
import {isAdmin} from '../../../../lib/admin-auth';
export const dynamic='force-dynamic';
type GoogleError={access_token?:string;accessToken?:string;error?:string|{message?:string;status?:string};error_description?:string};
function err(d:GoogleError,s:number){return (d.error&&typeof d.error==='object'?d.error.message+' '+d.error.status:typeof d.error==='string'?d.error:d.error_description)||'Google API error '+s}
async function accessToken(request:NextRequest){
 const project=process.env.GCP_PROJECT_NUMBER,pool=process.env.GCP_WORKLOAD_IDENTITY_POOL_ID,provider=process.env.GCP_WORKLOAD_IDENTITY_POOL_PROVIDER_ID,sa=process.env.GCP_SERVICE_ACCOUNT_EMAIL,oidc=request.headers.get('x-vercel-oidc-token')||process.env.VERCEL_OIDC_TOKEN;
 const missing=[!project&&'GCP_PROJECT_NUMBER',!pool&&'GCP_WORKLOAD_IDENTITY_POOL_ID',!provider&&'GCP_WORKLOAD_IDENTITY_POOL_PROVIDER_ID',!sa&&'GCP_SERVICE_ACCOUNT_EMAIL',!oidc&&'Vercel OIDC token'].filter(Boolean);
 if(missing.length)throw new Error('Google Workload Identity Federation missing: '+missing.join(', '));
 const audience='//iam.googleapis.com/projects/'+project+'/locations/global/workloadIdentityPools/'+pool+'/providers/'+provider;
 const st=await fetch('https://sts.googleapis.com/v1/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({grant_type:'urn:ietf:params:oauth:grant-type:token-exchange',audience,requested_token_type:'urn:ietf:params:oauth:token-type:access_token',subject_token_type:'urn:ietf:params:oauth:token-type:jwt',subject_token:oidc!,scope:'https://www.googleapis.com/auth/cloud-platform'}),cache:'no-store'});
 const sd=await st.json() as GoogleError;if(!st.ok||!sd.access_token)throw new Error('Google STS exchange failed: '+err(sd,st.status));
 const im=await fetch('https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts/'+encodeURIComponent(sa!)+':generateAccessToken',{method:'POST',headers:{Authorization:'Bearer '+sd.access_token,'Content-Type':'application/json'},body:JSON.stringify({scope:['https://www.googleapis.com/auth/analytics.readonly'],lifetime:'3600s'}),cache:'no-store'});
 const id=await im.json() as GoogleError;const token=id.accessToken||id.access_token;if(!im.ok||!token)throw new Error('Google service-account impersonation failed: '+err(id,im.status));return token;
}
async function report(token:string,property:string,days:number,dims:string[],metrics:string[]){
 const response=await fetch('https://analyticsdata.googleapis.com/v1beta/properties/'+encodeURIComponent(property)+':runReport',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({dateRanges:[{startDate:days+'daysAgo',endDate:'today'}],dimensions:dims.map(name=>({name})),metrics:metrics.map(name=>({name})),limit:10000}),cache:'no-store'});
 const data=await response.json();if(!response.ok)throw new Error('GA4 Data API HTTP '+response.status+': '+JSON.stringify(data).slice(0,1000));return data;
}
function rows(r:any){return (r?.rows||[]).map((row:any)=>{const o:Record<string,any>={};r.dimensionHeaders?.forEach((h:any,i:number)=>o[h.name]=row.dimensionValues?.[i]?.value);r.metricHeaders?.forEach((h:any,i:number)=>o[h.name]=Number(row.metricValues?.[i]?.value||0));return o})}
export async function GET(request:NextRequest){
 if(!(await isAdmin()))return NextResponse.json({error:'Unauthorized'},{status:401});
 const property=process.env.GA4_PROPERTY_ID;
 const required=['GA4_PROPERTY_ID','GCP_PROJECT_NUMBER','GCP_WORKLOAD_IDENTITY_POOL_ID','GCP_WORKLOAD_IDENTITY_POOL_PROVIDER_ID','GCP_SERVICE_ACCOUNT_EMAIL'];
 const missing=required.filter(k=>!process.env[k]);if(missing.length)return NextResponse.json({configured:false,source:'ga4',required:missing});
 const days=Math.min(90,Math.max(1,Number(request.nextUrl.searchParams.get('days')||30)));
 try{
  const token=await accessToken(request);
  const [total,daily,pages,sources,countries,devices,browsers,systems,events]=await Promise.all([
   report(token,property!,days,[],['totalUsers','sessions','screenPageViews']),
   report(token,property!,days,['date'],['screenPageViews','sessions','totalUsers']),
   report(token,property!,days,['pagePath'],['screenPageViews','totalUsers']),
   report(token,property!,days,['sessionSourceMedium'],['sessions','totalUsers']),
   report(token,property!,days,['country'],['sessions']),
   report(token,property!,days,['deviceCategory'],['sessions']),
   report(token,property!,days,['browser'],['sessions']),
   report(token,property!,days,['operatingSystem'],['sessions']),
   report(token,property!,days,['eventName'],['eventCount'])
  ]);
  const m=total.rows?.[0]?.metricValues||[];
  return NextResponse.json({configured:true,source:'ga4',days,environment:'production',total:{visitors:Number(m[0]?.value||0),sessions:Number(m[1]?.value||0),pageviews:Number(m[2]?.value||0)},byDay:rows(daily).map((x:any)=>({date:String(x.date||'').replace(/^(\\d{4})(\\d{2})(\\d{2})$/,'$1-$2-$3'),value:x.screenPageViews,visitors:x.totalUsers})),byPage:rows(pages).map((x:any)=>({requestPath:x.pagePath,value:x.screenPageViews,visitors:x.totalUsers})),byReferrer:rows(sources).map((x:any)=>({referrerHostname:x.sessionSourceMedium,value:x.sessions,visitors:x.totalUsers})),byCountry:rows(countries).map((x:any)=>({country:x.country,value:x.sessions})),byDevice:rows(devices).map((x:any)=>({deviceType:x.deviceCategory,value:x.sessions})),byBrowser:rows(browsers).map((x:any)=>({browserName:x.browser,value:x.sessions})),byOs:rows(systems).map((x:any)=>({osName:x.operatingSystem,value:x.sessions})),byEvents:rows(events).map((x:any)=>({eventName:x.eventName,value:x.eventCount})),customEventsAvailable:true,leadForwardingConfigured:Boolean(process.env.FUB_API_KEY&&process.env.FUB_SYSTEM_KEY)});
 }catch(e){const detail=e instanceof Error?e.message:'Unknown GA4 error';return NextResponse.json({error:'Unable to load Google Analytics 4 data.',detail},{status:502})}
}