'use client';
import {track as vercelTrack} from '@vercel/analytics';

declare global {
 interface Window { gtag?: (command:string,eventName:string,parameters?:Record<string,unknown>)=>void }
}

export function track(eventName:string,parameters?:Record<string,unknown>){
 vercelTrack(eventName,parameters as Record<string,string|number|boolean>|undefined);
 if(typeof window!=='undefined'&&typeof window.gtag==='function'){
  // GA4 event names must use letters, numbers, and underscores.
  // Keep the original readable name in Vercel Analytics, but normalize it for GA4.
  const ga4EventName=eventName.trim().replace(/[^A-Za-z0-9_]+/g,'_').replace(/^_+|_+$/g,'').toLowerCase();
  if(ga4EventName)window.gtag('event',ga4EventName,parameters);
 }
}
