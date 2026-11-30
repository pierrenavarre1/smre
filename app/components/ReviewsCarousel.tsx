'use client';

import { useEffect, useRef, useState } from 'react';
import { ReviewText } from './ReviewText';

type Review = { author:string; rating:number; text:string; relativeTime?:string; id?:string };
type ReviewResponse = { rating?:number; userRatingCount?:number; reviews?:Review[]; live?:boolean };

export function ReviewsCarousel(){
  const [data,setData]=useState<ReviewResponse>({});
  const [loaded,setLoaded]=useState(false);
  const [trackIndex,setTrackIndex]=useState(1);
  const [transitionEnabled,setTransitionEnabled]=useState(true);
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
  const loopedReviews=reviews.length>1?[reviews[reviews.length-1],...reviews,reviews[0]]:reviews;
  const visibleIndex=reviews.length>1?(trackIndex-1+reviews.length)%reviews.length:0;
  const slideIndex=reviews.length>1?trackIndex:0;

  useEffect(()=>{
    if(!visible || autoPaused || reviews.length<2) return;
    const timer=window.setTimeout(()=>setTrackIndex(i=>i+1),5500);
    return()=>window.clearTimeout(timer);
  },[visible,autoPaused,trackIndex,reviews.length]);

  useEffect(()=>()=>{
    if(resumeTimerRef.current!==null) window.clearTimeout(resumeTimerRef.current);
  },[]);

  const pauseAutoAdvance=()=>{
    setAutoPaused(true);
    if(resumeTimerRef.current!==null) window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current=window.setTimeout(()=>setAutoPaused(false),8000);
  };

  const review=reviews[visibleIndex];

  useEffect(()=>{
    if(transitionEnabled)return;
    const frame=window.requestAnimationFrame(()=>setTransitionEnabled(true));
    return()=>window.cancelAnimationFrame(frame);
  },[transitionEnabled]);

  useEffect(()=>{if(reviews.length>1&&trackIndex===0)setTrackIndex(1);else if(reviews.length<=1)setTrackIndex(0);setTransitionEnabled(true);},[reviews.length]);

  const finishLoopTransition=(event:React.TransitionEvent<HTMLDivElement>)=>{
    if(event.target!==event.currentTarget||reviews.length<2)return;
    if(trackIndex===reviews.length+1){setTransitionEnabled(false);setTrackIndex(1);}
    else if(trackIndex===0){setTransitionEnabled(false);setTrackIndex(reviews.length);}
  };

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
    setTransitionEnabled(true);
    setTrackIndex(current=>current+(delta>0?1:-1));
  };
  const rating=data.rating || 0;

  return <section ref={ref} className="reviews-section section container" aria-label="Google client reviews">
    <style>{`
      .reviews-section{padding-top:clamp(34px,4vw,54px);padding-bottom:clamp(38px,4vw,58px)}
      .reviews-section .reviews-head{display:flex;align-items:center;justify-content:space-between;gap:28px;padding-bottom:22px;border-bottom:1px solid #e1e3e8}
      .reviews-section .reviews-head h2{font:400 clamp(28px,3.2vw,38px)/1.14 var(--serif);letter-spacing:-.025em;color:var(--navy);margin:0;max-width:600px}
      .reviews-section .reviews-rating{flex:0 0 auto;min-width:170px;padding:15px 20px;background:transparent;border-left:0;padding:0;display:grid;gap:2px}
      .reviews-section .reviews-rating strong{font:400 34px/1.05 var(--serif);color:var(--navy)}
      .reviews-section .reviews-rating>span,.reviews-section .stars{color:#b78a28;letter-spacing:.08em}
      .reviews-section .reviews-rating small{font-size:11px;color:#66707d}
      .reviews-section .review-stage{display:grid;grid-template-columns:42px minmax(0,1fr) 42px;align-items:center;gap:16px;margin:24px auto 0;max-width:900px}
      .reviews-section .review-carousel-viewport{display:block;width:100%;min-width:0;max-width:100%;overflow:hidden;position:relative}
      .reviews-section .review-quote{box-sizing:border-box;width:100%;max-width:100%;margin:0;min-height:160px;padding:30px 38px;background:#fff;border:1px solid #e4e6ea;box-shadow:0 5px 20px rgba(15,20,71,.045);display:flex;flex-direction:column;justify-content:center;gap:12px}
      .reviews-section .review-quote .stars{font-size:15px}
      .reviews-section .review-quote .review-expandable-text{font-size:16px;line-height:1.75;color:#394252;margin:0}
      .reviews-section .review-quote footer{font-size:12px;color:#68717e;padding-top:5px}
      .reviews-section .review-quote .review-expand-toggle{margin-top:5px;padding:0;border:0;background:none;color:var(--navy);font-size:12px;font-weight:650;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
      .reviews-section .review-arrow{width:40px;height:40px;border:1px solid #d9dde4;border-radius:50%;background:#fff;color:var(--navy);font-size:18px;cursor:pointer;transition:background .15s,border-color .15s}
      .reviews-section .review-arrow:hover{background:#f5f2eb;border-color:#c7a66a}
      .reviews-section .review-dots{display:flex;justify-content:center;gap:7px;margin:18px 0 10px}
      .reviews-section .reviews-source{text-align:center;margin-top:12px}
      .reviews-section .reviews-source a{font-size:12px;font-weight:650;color:var(--navy);text-decoration:underline;text-underline-offset:3px}
      .reviews-section .review-loading{margin:22px auto 0;max-width:900px;padding:22px 26px;background:#f6f5f1;color:#626b77;font-size:13px}
      .reviews-section .review-see-all{display:inline-block;margin-top:13px;padding:9px 15px;border:1px solid #d9dde4;color:var(--navy);font-size:12px;font-weight:650;text-decoration:none;transition:background .15s,border-color .15s}
      .reviews-section .review-see-all:hover{background:#f5f2eb;border-color:#c7a66a}
      @media(max-width:650px){
        .reviews-section .reviews-head{align-items:flex-start;flex-direction:column;gap:14px}
        .reviews-section .reviews-rating{min-width:0;width:100%;grid-template-columns:auto auto;align-items:center;column-gap:12px;padding:0}
        .reviews-section .reviews-rating strong{grid-row:span 2;font-size:30px}
        .reviews-section .reviews-rating small{grid-column:2}
        .reviews-section .review-stage{grid-template-columns:30px minmax(0,1fr) 30px;gap:5px;margin-top:18px}
        .reviews-section .review-arrow{width:30px;height:30px;font-size:15px}
        .reviews-section .review-quote{min-height:180px;padding:22px 18px;gap:10px}
        .reviews-section .review-quote .review-expandable-text{font-size:14px;line-height:1.65}
      }
    `}</style>
    <div className="reviews-head">
      <div><h2>Here's what our clients say about us.</h2></div>
      <div className="reviews-rating"><strong>{rating ? rating.toFixed(1) : '—'}</strong><span>★ ★ ★ ★ ★</span><small>{data.userRatingCount ? `${data.userRatingCount} Google reviews` : 'Google reviews'}</small></div>
    </div>
    {review ? <>
      <div className="review-stage">
        <button className="review-arrow" aria-label="Previous review" onClick={()=>{pauseAutoAdvance();setTransitionEnabled(true);setTrackIndex(i=>i-1)}}>←</button>
        <div className="review-carousel-viewport" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd} aria-label="Client reviews"><div className="review-carousel-track" onTransitionEnd={finishLoopTransition} style={{display:'flex',width:'100%',minWidth:0,transform:`translate3d(-${slideIndex*100}%,0,0)`,transition:transitionEnabled?'transform 420ms cubic-bezier(0.22,0.61,0.36,1)':'none'}}>{loopedReviews.map((item,i)=><div className="review-carousel-slide" key={`${item.author}-${item.id||i}-${i}`} style={{flex:'0 0 100%',width:'100%',minWidth:0,boxSizing:'border-box'}}><blockquote className="review-quote"><div className="stars" aria-label={`${item.rating} out of 5 stars`}>{'★'.repeat(Math.max(0,Math.round(item.rating)))}</div><ReviewText>{item.text ? `“${item.text}”` : '5-star Google review'}</ReviewText><footer>{item.author}{item.relativeTime? ` · ${item.relativeTime}`:''}</footer></blockquote></div>)}</div></div>
        <button className="review-arrow" aria-label="Next review" onClick={()=>{pauseAutoAdvance();setTransitionEnabled(true);setTrackIndex(i=>i+1)}}>→</button>
      </div>
      <div className="review-dots" aria-hidden="true">{reviews.map((_,i)=><span key={i} className={i===visibleIndex?'active':''}/>)}</div>
      <div className="reviews-source"><a className="review-see-all" href="https://www.google.com/maps/place/?q=place_id:ChIJ4Uo61nlgvocR5W-xo_H_xJk" target="_blank" rel="noreferrer">See all Google reviews</a></div>
    </> : loaded ? <div className="review-loading">Google reviews are temporarily unavailable. <a href="https://www.google.com/maps/place/?q=place_id:ChIJ4Uo61nlgvocR5W-xo_H_xJk" target="_blank" rel="noreferrer">Read them on Google.</a></div> : <div className="review-loading">Loading Google reviews…</div>}
  </section>;
}
