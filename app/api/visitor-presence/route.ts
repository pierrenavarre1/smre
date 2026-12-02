import {NextRequest,NextResponse} from 'next/server';
import {get,list,put,del} from '@vercel/blob';

export const dynamic='force-dynamic';
const PREFIX='analytics/live-visitors/';
const TTL=2*60*1000;

export async function POST(request:NextRequest){
 if(process.env.VERCEL_ENV!=='production') return NextResponse.json({ok:true,tracked:false});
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

