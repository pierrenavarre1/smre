'use client';

import Link from 'next/link';
import { track } from '@vercel/analytics';
import type { ReactNode } from 'react';

export function GuideTopicLinks(){
  const topics=[
    {href:'#guide-category-local-buying',label:'Buying',name:'Buying',icon:<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-6h6v6" /></svg>},
    {href:'#guide-category-local-selling',label:'Selling',name:'Selling',icon:<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="8" r="4" /><path d="m11 11 9 9m-4-4 2-2m-5-1 2-2" /></svg>},
    {href:'#guide-category-land-acreage',label:'Land & acreage',name:'Land & acreage',icon:<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22v-7" /><path d="M7 15a5 5 0 0 1-1-9.9A6 6 0 0 1 17.5 4 5 5 0 0 1 18 14.9" /><path d="M8 12h8" /></svg>}
  ];
  return <nav className="guides-topic-links" aria-label="Browse guide topics">
    {topics.map(topic=><a key={topic.name} href={topic.href} onClick={()=>track('Guide Shortcut Click',{topic:topic.name})}>{topic.icon}<span>{topic.label}</span></a>)}
  </nav>;
}

export function GuideCardLink({href,slug,title,className,children}:{href:string;slug:string;title:string;className:string;children:ReactNode}){
  return <Link href={href} className={className} onClick={()=>track('Guide Click',{guideSlug:slug,guideTitle:title})}>{children}</Link>;
}
