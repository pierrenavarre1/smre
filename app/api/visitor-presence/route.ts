import {NextRequest,NextResponse} from 'next/server';
import {put} from '@vercel/blob';

export const dynamic='force-dynamic';

export async function POST(request:NextRequest){
  try{
    const body=await request.json();
    const session=typeof body?.session==='string'?body.session:'';
    if(!/^[a-f0-9-]{36}$/i.test(session)) return NextResponse.json({ok:false},{status:400});
    if(process.env.VERCEL_ENV!=='production') return NextResponse.json({ok:true,tracked:false});
    const city=request.headers.get('x-vercel-ip-city')||'';
    const region=request.headers.get('x-vercel-ip-country-region')||'';
    const country=request.headers.get('x-vercel-ip-country')||'';
    const lat=Number(request.headers.get('x-vercel-ip-latitude'));
    const lon=Number(request.headers.get('x-vercel-ip-longitude'));
    const record={city,region,country,lat:Number.isFinite(lat)?Math.round(lat*10)/10:null,lon:Number.isFinite(lon)?Math.round(lon*10)/10:null,lastSeen:Date.now()};
    await put('visitor-presence/'+session+'.json',JSON.stringify(record),{access:'private',allowOverwrite:true});
    return NextResponse.json({ok:true,tracked:true});
  }catch(error){
    console.error('Visitor presence update failed',error);
    return NextResponse.json({ok:false},{status:500});
  }
}
