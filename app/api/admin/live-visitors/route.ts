import {NextRequest,NextResponse} from 'next/server';
import {get,list,put,del} from '@vercel/blob';

export const dynamic='force-dynamic';
const PREFIX='analytics/live-visitors/';
const TTL=2*60*1000;

export async function POST(request:NextRequest){
 try{
  const body=await request.json();
  const id=String(body?.id||'');
  if(!/^[a-f0-9-]{36}$/i.test(id)) return NextResponse.json({ok:false},{status:400});
  // Vercel supplies approximate network geolocation. No IP address or GPS data is collected.
  const city=decodeURIComponent(request.headers.get('x-vercel-ip-city')||'').slice(0,80);
  const region=decodeURIComponent(request.headers.get('x-vercel-ip-country-region')||'').slice(0,80);
  const country=decodeURIComponent(request.headers.get('x-vercel-ip-country')||'').slice(0,8);
  const lat=Number(request.headers.get('x-vercel-ip-latitude'));
  const lon=Number(request.headers.get('x-vercel-ip-longitude'));
  if(!city||!Number.isFinite(lat)||!Number.isFinite(lon)) return NextResponse.json({ok:true,tracked:false});
  const record={city,region,country,lat:Math.round(lat*10)/10,lon:Math.round(lon*10)/10,lastSeen:Date.now()};
  await put(PREFIX+id+'.json',JSON.stringify(record),{access:'private',allowOverwrite:true,contentType:'application/json'});
  return NextResponse.json({ok:true,tracked:true},{headers:{'Cache-Control':'no-store'}});
 }catch{return NextResponse.json({ok:false},{status:503})}
}

export async function GET(){
 const {isAdmin}=await import('../../../lib/admin-auth');
 if(!(await isAdmin())) return NextResponse.json({error:'Unauthorized'},{status:401});
 try{
  const {blobs}=await list({prefix:PREFIX,limit:200});
  const now=Date.now();
  const records=await Promise.all(blobs.map(async blob=>{
   try{
    const result=await get(blob.pathname,{access:'private',useCache:false});
    if(!result?.stream)return null;
    const value=JSON.parse(await new Response(result.stream).text());
    if(!value.lastSeen||now-value.lastSeen>TTL){await del(blob.pathname);return null;}
    return value;
   }catch{return null}
  }));
  const visitors=records.filter(Boolean);
  const grouped=new Map<string,{city:string;region:string;country:string;lat:number;lon:number;count:number}>();
  for(const v of visitors as any[]){
   const key=[v.city,v.region,v.country].join('|');
   const item=grouped.get(key)||{city:v.city,region:v.region,country:v.country,lat:v.lat,lon:v.lon,count:0};
   item.count++;grouped.set(key,item);
  }
  return NextResponse.json({active:visitors.length,cities:[...grouped.values()]},{headers:{'Cache-Control':'no-store'}});
 }catch(error){
  console.error('Live visitor lookup failed',error);
  return NextResponse.json({active:0,cities:[],unavailable:true},{headers:{'Cache-Control':'no-store'}});
 }
}
