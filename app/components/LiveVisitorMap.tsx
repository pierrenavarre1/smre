'use client';
import {useEffect,useState} from 'react';
import styles from './LiveVisitorMap.module.css';

type City={city:string;region:string;country:string;lat:number|null;lon:number|null;visitors:number};
type Data={activeVisitors:number;cities:City[]};

export function LiveVisitorMap(){
 const [data,setData]=useState<Data>({activeVisitors:0,cities:[]});
 const [error,setError]=useState('');
 useEffect(()=>{
  let active=true;
  const load=()=>fetch('/api/admin/live-visitors',{cache:'no-store'}).then(async response=>{
   if(!response.ok)throw new Error('Unable to load live visitor data');
   const value=await response.json();if(active){setData(value);setError('');}
  }).catch(()=>{if(active)setError('Live visitor data is temporarily unavailable.');});
  load();const timer=window.setInterval(load,20000);
  return()=>{active=false;window.clearInterval(timer);};
 },[]);
 const positioned=data.cities.filter(c=>c.lat!==null&&c.lon!==null);
 return <section className={styles.panel}>
  <div className={styles.heading}><div><p className="eyebrow">LIVE VISITORS</p><h2>Where visitors are right now</h2></div><div className={styles.count}><strong>{data.activeVisitors}</strong><span>active now</span></div></div>
  <p className={styles.note}>Approximate city-level locations based on network information. No GPS permission or exact address is collected.</p>
  {error?<p className={styles.empty}>{error}</p>:data.activeVisitors===0?<p className={styles.empty}>No active visitors at the moment.</p>:<div className={styles.map}>
   <svg viewBox="0 0 900 500" role="img" aria-label="Approximate map of active visitor locations">
    <path className={styles.land} d="M92 78 L168 50 245 65 302 48 365 67 422 51 477 77 531 63 588 83 640 72 706 99 767 91 809 133 785 177 808 217 777 259 789 303 755 345 725 393 678 408 647 443 592 420 551 438 500 411 455 424 412 396 367 410 323 383 281 398 247 369 208 377 177 343 137 329 123 285 90 258 109 218 80 180 Z"/>
    {positioned.map((city,i)=><circle key={city.city+city.region} className={styles.dot} cx={Math.max(90,Math.min(810,((city.lon!+125)/59)*720+90))} cy={Math.max(55,Math.min(440,((49-city.lat!)/25)*360+55))} r={Math.min(13,5+city.visitors*2)}><title>{city.city}, {city.region}: {city.visitors}</title></circle>)}
   </svg>
  </div>}
  {data.cities.length>0&&<div className={styles.cities}>{data.cities.map(city=><div key={city.city+city.region+city.country}><span><i/>{city.city}{city.region?', '+city.region:''}</span><strong>{city.visitors}</strong></div>)}</div>}
  <p className={styles.footer}>Updates every 20 seconds · A visitor is considered active for two minutes after their last page activity.</p>
 </section>;
}
