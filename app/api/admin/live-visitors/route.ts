import {NextResponse} from 'next/server';
import {del,get,list} from '@vercel/blob';
import {isAdmin} from '../../../lib/admin-auth';

export const dynamic='force-dynamic';

export async function GET(){
  if(!(await isAdmin())) return NextResponse.json({error:'Unauthorized'},{status:401});
  try{
    const {blobs}=await list({prefix:'visitor-presence/',limit:200});
    const cutoff=Date.now()-120000;
    const active=await Promise.all(blobs.map(async blob=>{
      try{
        const result=await get(blob.pathname,{access:'private',useCache:false});
        if(!result)return null;
        const value=JSON.parse(await new Response(result.stream).text());
        if(!value.lastSeen||value.lastSeen<cutoff){await del(blob.url);return null;}
        return value;
      }catch{return null;}
    }));
    const cities=new Map<string,{city:string;region:string;country:string;lat:number|null;lon:number|null;visitors:number}>();
    for(const item of active){
      if(!item?.city)continue;
      const key=[item.city,item.region,item.country].join('|');
      const current=cities.get(key)||{city:item.city,region:item.region||'',country:item.country||'',lat:item.lat??null,lon:item.lon??null,visitors:0};
      current.visitors++;
      cities.set(key,current);
    }
    return NextResponse.json({activeVisitors:active.filter(Boolean).length,cities:[...cities.values()].sort((a,b)=>b.visitors-a.visitors)});
  }catch(error){
    console.error('Live visitor lookup failed',error);
    return NextResponse.json({error:'Unable to load live visitors'},{status:500});
  }
}
