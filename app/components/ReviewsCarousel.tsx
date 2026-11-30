'use client';

import { useEffect, useRef, useState } from 'react';
import { ReviewText } from './ReviewText';

type Review = { author:string; rating:number; text:string; relativeTime?:string };
type ReviewResponse = { rating?:number; userRatingCount?:number; reviews?:Review[]; live?:boolean };

export function ReviewsCarousel(){
  const [data,setData]=useState<ReviewResponse>({});
  const [loaded,setLoaded]=useState(false);
  const [index,setIndex]=useState(0);
  const [visible,setVisible]=useState(false);
  const [autoPaused,setAutoPaused]=useState(false);
  const resumeTimerRef=useRef<number|null>(null);
  const ref=useRef<HTMLElement|null>(null);
  const touchStartXRef=useRef<number|null>(null);

  useEffect(()=>{
    let active=true;
    const load=()=>fetch('/api/reviews',{cache:'no-store'})
      .then(r=>r.ok?r.json():null)
      .then((result:ReviewResponse|null)=>{
        if(!active) return;
        setData(result || {reviews:[]});
        setLoaded(true);
      })
      .catch(()=>{
        if(active){
          setData({reviews:[]});
          setLoaded(true);
        }
      });
    load();
    const refresh=window.setInterval(load,5*60*1000);
    return()=>{ active=false; window.clearInterval(refresh); };
  },[]);

  useEffect(()=>{
    const node=ref.current;
    if(!node) return;
    const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.35});
    observer.observe(node);
    return()=>observer.disconnect();
  },[]);

  const reviews=data.reviews || [];

  useEffect(()=>{
    if(!visible || autoPaused || reviews.length<2) return;
    const timer=window.setTimeout(()=>setIndex(i=>(i+1)%reviews.length),5500);
    return()=>window.clearTimeout(timer);
  },[visible,autoPaused,index,reviews.length]);

  useEffect(()=>()=>{
    if(resumeTimerRef.current!==null) window.clearTimeout(resumeTimerRef.current);
  },[]);

  const pauseAutoAdvance=()=>{
    setAutoPaused(true);
    if(resumeTimerRef.current!==null) window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current=window.setTimeout(()=>setAutoPaused(false),8000);
  };

  const review=reviews[index%Math.max(reviews.length,1)];

  const handleTouchStart=(event:React.TouchEvent<HTMLDivElement>)=>{
    touchStartXRef.current=event.touches[0]?.clientX ?? null;
  };
  const handleTouchEnd=(event:React.TouchEvent<HTMLDivElement>)=>{
    const startX=touchStartXRef.current;
    touchStartXRef.current=null;
    if(startX===null) return;
    const delta=startX-(event.changedTouches[0]?.clientX ?? startX);
    if(Math.abs(delta)<45) return;
    pauseAutoAdvance();
    setIndex(current=>(current+(delta>0?1:-1)+reviews.length)%reviews.length);
  };
  const rating=data.rating || 0;

  return <section ref={ref} className="reviews-section section container" aria-label="Google client reviews">
    <style>{`.reviews-section .reviews-rating > span,.reviews-section .stars{color:#D4A017}`}</style>
    <div className="reviews-head">
      <div><h2>Here's what our clients say about us.</h2></div>
      <div className="reviews-rating"><strong>{rating ? rating.toFixed(1) : '—'}</strong><span>★ ★ ★ ★ ★</span><small>{data.userRatingCount ? `${data.userRatingCount} Google reviews` : 'Google reviews'}</small></div>
    </div>
    {review ? <>
      <div className="review-stage">
        <button className="review-arrow" aria-label="Previous review" onClick={()=>{pauseAutoAdvance();setIndex(i=>(i-1+reviews.length)%reviews.length)}}>←</button>
        <div className="review-carousel-viewport" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd} aria-label="Client reviews"><div className="review-carousel-track" style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}>{reviews.map((item,i)=><div className="review-carousel-slide" key={`${item.author}-${i}`}><blockquote className="review-quote"><div className="stars" aria-label={`${item.rating} out of 5 stars`}>{'★'.repeat(Math.max(0,Math.round(item.rating)))}</div><ReviewText>{item.text ? `“${item.text}”` : '5-star Google review'}</ReviewText><footer>{item.author}{item.relativeTime?` · ${item.relativeTime}`:''}</footer></blockquote></div>)}</div></div>
        <button className="review-arrow" aria-label="Next review" onClick={()=>{pauseAutoAdvance();setIndex(i=>(i+1)%reviews.length)}}>→</button>
      </div>
      <div className="review-dots" aria-hidden="true">{reviews.map((_,i)=><span key={i} className={i===index?'active':''}/>)}</div>
      <div className="reviews-source"><a href="https://www.google.com/maps/place/?q=place_id:ChIJ4Uo61nlgvocR5W-xo_H_xJk" target="_blank" rel="noreferrer">Read Google Reviews</a></div>
    </> : loaded ? <div className="review-loading">Google reviews are temporarily unavailable. <a href="https://www.google.com/maps/place/?q=place_id:ChIJ4Uo61nlgvocR5W-xo_H_xJk" target="_blank" rel="noreferrer">Read them on Google.</a></div> : <div className="review-loading">Loading Google reviews…</div>}
  </section>;
}
