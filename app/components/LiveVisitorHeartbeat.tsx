'use client';
import {useEffect} from 'react';

export function LiveVisitorHeartbeat(){
 useEffect(()=>{
  let id=sessionStorage.getItem('smre_live_visitor');
  if(!id){id=crypto.randomUUID();sessionStorage.setItem('smre_live_visitor',id)}
  let stopped=false;
  const send=()=>{if(!stopped)fetch('/api/visitor-presence',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id}),keepalive:true}).catch(()=>{})};
  send();
  const timer=window.setInterval(send,45000);
  const onVisible=()=>{if(document.visibilityState==='visible')send()};
  document.addEventListener('visibilitychange',onVisible);
  return()=>{stopped=true;window.clearInterval(timer);document.removeEventListener('visibilitychange',onVisible)};
 },[]);
 return null;
}
