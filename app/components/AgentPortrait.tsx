'use client';

import Image from 'next/image';
import { useState } from 'react';

export function AgentPortrait({src,alt,name}:{src:string;alt:string;name:string}){
  const [failed,setFailed]=useState(false);
  if(failed){
    const initials=name.split(/\\s+/).map(part=>part[0]).join('').slice(0,2).toUpperCase();
    return <div className="agent-photo agent-photo-fallback" role="img" aria-label={`${alt}. Portrait unavailable.`} style={{display:'grid',placeItems:'center',minHeight:360,width:'100%',height:'100%',background:'#f1f0ec',color:'#101a43',fontFamily:'var(--serif)',fontSize:64}}>
      <span>{initials}</span>
    </div>;
  }
  return <Image src={src} alt={alt} width={700} height={700} className="agent-photo" unoptimized onError={()=>setFailed(true)} />;
}
