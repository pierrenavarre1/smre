'use client';
import {track as vercelTrack} from '@vercel/analytics';

declare global {
 interface Window { gtag?: (command:string,eventName:string,parameters?:Record<string,unknown>)=>void }
}

export function track(eventName:string,parameters?:Record<string,unknown>){
 vercelTrack(eventName,parameters as Record<string,string|number|boolean>|undefined);
 if(typeof window!=='undefined'&&typeof window.gtag==='function'){
  window.gtag('event',eventName,parameters);
 }
}
