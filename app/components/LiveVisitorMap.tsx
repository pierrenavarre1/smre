'use client';
import {useEffect,useState} from 'react';

type City={city:string;region:string;country:string;lat:number;lon:number;count:number};
type Feed={active:number;cities:City[];unavailable?:boolean};

export function LiveVisitorMap(){
 const [feed,setFeed]=useState<Feed>({active:0,cities:[]});
 const [updated,setUpdated]=useState<Date|null>(null);
 useEffect(()=>{
  let alive=true;
  const load=()=>fetch('/api/admin/live-visitors',{cache:'no-store'}).then(r=>r.ok?r.json():null).then((v:Feed|null)=>{if(alive&&v){setFeed(v);setUpdated(new Date())}}).catch(()=>{});
  load();const timer=window.setInterval(load,20000);
  return()=>{alive=false;window.clearInterval(timer)};
 },[]);
 const positions=feed.cities.map(c=>({...c,x:Math.max(28,Math.min(730,80+(c.lon+125)*10.2)),y:Math.max(30,Math.min(410,65+(50-c.lat)*12.2))}));
 return <section className="admin-analytics-panel live-visitors-panel">
  <div className="admin-analytics-panel-head"><div><p className="eyebrow">LIVE WEBSITE ACTIVITY</p><h2>Visitors right now</h2></div><div className="live-visitors-count"><strong>{feed.active}</strong><span>active now</span></div></div>
  <p className="admin-muted live-visitors-note">Approximate city locations based on network data. Updated every 20 seconds. No GPS or exact addresses are collected.</p>
  <div className="live-visitors-map" role="img" aria-label={feed.cities.length?feed.cities.map(c=>c.city+', '+c.region+': '+c.count+' active').join('; '):'No active visitor locations yet'}>
   <svg viewBox="0 0 760 440" aria-hidden="true">
    <defs><pattern id="live-map-grid" width="38" height="38" patternUnits="userSpaceOnUse"><path d="M38 0H0V38" fill="none" stroke="#dce1e8" strokeWidth="1"/></pattern></defs>
    <rect width="760" height="440" fill="#f7f8fa"/><rect width="760" height="440" fill="url(#live-map-grid)"/>
    <path d="M80 88 L115 77 146 81 170 65 204 70 230 84 265 75 290 91 321 87 344 102 379 91 405 101 435 92 463 108 490 104 515 118 542 112 567 127 594 120 620 139 648 148 670 171 687 188 674 205 659 211 645 229 632 249 612 261 594 284 573 291 560 313 542 325 520 321 501 341 480 338 466 357 445 354 429 369 408 360 389 370 372 357 350 365 330 350 310 356 290 339 271 348 252 332 232 333 218 315 196 309 182 290 162 284 148 264 131 250 121 230 104 216 95 193 84 175 75 151 80 128Z" fill="#e8edf2" stroke="#cbd3dd" strokeWidth="2"/>
    <path d="M80 88 L115 77 146 81 170 65 204 70 230 84 265 75 290 91 321 87 344 102 379 91 405 101 435 92 463 108 490 104 515 118 542 112 567 127 594 120 620 139 648 148 670 171 687 188 674 205 659 211 645 229 632 249 612 261 594 284 573 291 560 313 542 325 520 321 501 341 480 338 466 357 445 354 429 369 408 360 389 370 372 357 350 365 330 350 310 356 290 339 271 348 252 332 232 333 218 315 196 309 182 290 162 284 148 264 131 250 121 230 104 216 95 193 84 175 75 151 80 128Z" fill="none" stroke="#cbd3dd" strokeWidth="1"/>
    {positions.map((p,i)=><g key={p.city+'-'+p.region}><circle cx={p.x} cy={p.y} r={Math.min(18,7+p.count*1.8)} fill="#c59b55" opacity=".2"/><circle cx={p.x} cy={p.y} r="5.5" fill="#0f1447" stroke="#fff" strokeWidth="2"/><title>{p.city}, {p.region}: {p.count} active</title></g>)}
    <text x="25" y="420" fill="#7b8492" fontSize="11">Approximate visitor city distribution · not street-level</text>
   </svg>
  </div>
  {feed.cities.length?<div className="live-visitors-city-list">{[...feed.cities].sort((a,b)=>b.count-a.count).map(c=><div key={c.city+c.region+c.country}><span><i/>{c.city}{c.region?', '+c.region:''}{c.country&&c.country!=='US'?', '+c.country:''}</span><strong>{c.count}</strong></div>)}</div>:<p className="admin-muted live-visitors-empty">{feed.unavailable?'Live visitor storage is not available in this deployment yet.':'No active visitors with a city location right now.'}</p>}
  <p className="admin-analytics-footnote">{updated ? 'Last checked '+updated.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'}) : 'Waiting for first update…'}</p>
 </section>;
}
