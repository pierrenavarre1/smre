import {NextResponse} from 'next/server';
import {get,list,del} from '@vercel/blob';
import {isAdmin} from '../../../lib/admin-auth';

export const dynamic='force-dynamic';
const PREFIX='analytics/live-visitors/';
const TTL=2*60*1000;

export async function GET(){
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
