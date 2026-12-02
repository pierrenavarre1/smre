'use client';
import {useEffect} from 'react';

export function LiveVisitorHeartbeat(){
  useEffect(()=>{
    let session=sessionStorage.getItem('smre_visitor_session');
    if(!session){session=crypto.randomUUID();sessionStorage.setItem('smre_visitor_session',session);}
    const send=()=>fetch('/api/visitor-presence',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({session}),keepalive:true}).catch(()=>{});
    send();
    const timer=window.setInterval(send,45000);
    const onVisible=()=>{if(document.visibilityState==='visible')send();};
    document.addEventListener('visibilitychange',onVisible);
    return()=>{window.clearInterval(timer);document.removeEventListener('visibilitychange',onVisible);};
  },[]);
  return null;
}
