'use client';

import { useEffect, useRef, useState } from 'react';
import { ReviewText } from './ReviewText';

type Review = { author:string; rating:number; text:string; relativeTime?:string; id?:string };
type ReviewResponse = { rating?:number; userRatingCount?:number; reviews?:Review[]; live?:boolean };

export function ReviewsCarousel(){
  const [data,setData]=useState<ReviewResponse>({});
  const [loaded,setLoaded]=useState(false);
  const [currentIndex,setCurrentIndex]=useState(0);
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
    const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.2});
    observer.observe(node);
    return()=>observer.disconnect();
  },[]);

  const reviews=data.reviews || [];
  const count=reviews.length;
  const activeIndex=count ? ((currentIndex%count)+count)%count : 0;

  useEffect(()=>{
    if(!visible || autoPaused || count<2) return;
    const timer=window.setTimeout(()=>setCurrentIndex(i=>(i+1)%count),5500);
    return()=>window.clearTimeout(timer);
  },[visible,autoPaused,currentIndex,count]);

  useEffect(()=>()=>{
    if(resumeTimerRef.current!==null) window.clearTimeout(resumeTimerRef.current);
  },[]);

  const pauseAutoAdvance=()=>{
    setAutoPaused(true);
    if(resumeTimerRef.current!==null) window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current=window.setTimeout(()=>setAutoPaused(false),8000);
  };

  const move=(direction:number)=>{
    pauseAutoAdvance();
    setCurrentIndex(i=>count ? (i+direction+count)%count : 0);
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
    move(delta>0?1:-1);
  };

  const rating=data.rating || 0;
  const review=reviews[activeIndex];

  return <section ref={ref} className="reviews-section section container" aria-label="Google client reviews">
    <style>{`
      .reviews-section{padding-top:clamp(34px,4vw,54px);padding-bottom:clamp(38px,4vw,58px)}
      .reviews-section .reviews-head{display:flex;align-items:center;justify-content:space-between;gap:28px;padding-bottom:22px;border-bottom:1px solid #e1e3e8}
      .reviews-section .reviews-head h2{font:400 clamp(28px,3.2vw,38px)/1.14 var(--serif);letter-spacing:-.025em;color:var(--navy);margin:0;max-width:600px}
      .reviews-section .reviews-rating{flex:0 0 auto;min-width:170px;padding:0;background:transparent;border:0;display:grid;gap:2px}
      .reviews-section .reviews-rating strong{font:400 34px/1.05 var(--serif);color:var(--navy)}
      .reviews-section .reviews-rating>span,.reviews-section .stars{color:#b78a28;letter-spacing:.08em}
      .reviews-section .reviews-rating small{font-size:11px;color:#66707d}
      .reviews-section .review-stage{display:grid;grid-template-columns:42px minmax(0,1fr) 42px;align-items:center;gap:16px;margin:24px auto 0;max-width:900px;width:100%;min-width:0}
      .reviews-section .review-carousel-viewport{display:block;width:100%;min-width:0;max-width:100%;overflow:hidden;position:relative}
      .reviews-section .review-quote{display:flex;box-sizing:border-box;width:100%;max-width:100%;min-width:0;margin:0;min-height:160px;padding:30px 38px;background:#fff;border:1px solid #e4e6ea;box-shadow:0 5px 20px rgba(15,20,71,.045);flex-direction:column;justify-content:center;gap:12px}
      .reviews-section .review-quote .stars{font-size:15px}
      .reviews-section .review-quote .review-expandable-text{font-size:16px;line-height:1.75;color:#394252;margin:0;overflow-wrap:anywhere}
      .reviews-section .review-quote footer{font-size:12px;color:#68717e;padding-top:5px}
      .reviews-section .review-dots{display:flex;justify-content:center;gap:7px;margin:18px 0 10px}
      .reviews-section .review-dots button{width:8px;height:8px;padding:0;border:0;border-radius:99px;background:#c9cbd2;cursor:pointer}
      .reviews-section .review-dots button.active{width:30px;background:var(--navy)}
      .reviews-section .reviews-source{text-align:center;margin-top:12px}
      .reviews-section .review-loading{margin:22px auto 0;max-width:900px;padding:22px 26px;background:#f6f5f1;color:#626b77;font-size:13px}
      .reviews-section .review-see-all{display:inline-block;margin-top:13px;padding:9px 15px;border:1px solid #d9dde4;color:var(--navy);font-size:12px;font-weight:650;text-decoration:none;transition:background .15s,border-color .15s}
      .reviews-section .review-see-all:hover{background:#f5f2eb;border-color:#c7a66a}
      .reviews-section .review-arrow{width:40px;height:40px;border:1px solid #d9dde4;border-radius:50%;background:#fff;color:var(--navy);font-size:18px;cursor:pointer}
      @media(max-width:650px){
        /* Avoid grid/flex intrinsic sizing on iOS: make the review card a normal full-width block. */
        .reviews-section .review-stage{display:block!important;width:100%!important;max-width:none!important;min-width:0!important}
        .reviews-section .review-stage>.review-arrow{display:none!important}
        .reviews-section .review-carousel-viewport{display:block!important;position:relative!important;width:100%!important;max-width:100%!important;min-width:0!important;overflow:hidden!important}
        .reviews-section .review-carousel-viewport>.review-quote{display:flex!important;position:relative!important;width:100%!important;max-width:100%!important;min-width:100%!important;margin:0!important;box-sizing:border-box!important}
        .reviews-section .reviews-head{align-items:flex-start;flex-direction:column;gap:14px}
        .reviews-section .reviews-rating{min-width:0;width:100%;grid-template-columns:auto auto;align-items:center;column-gap:12px}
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
        <button className="review-arrow" aria-label="Previous review" onClick={()=>move(-1)}>←</button>
        <div className="review-carousel-viewport" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd} aria-label="Client reviews">
          <blockquote className="review-quote" key={review.id || `${review.author}-${activeIndex}`}>
            <div className="stars" aria-label={`${review.rating} out of 5 stars`}>{'★'.repeat(Math.max(0,Math.round(review.rating)))}</div>
            <ReviewText>{review.text ? `“${review.text}”` : '5-star Google review'}</ReviewText>
            <footer>{review.author}{review.relativeTime? ` · ${review.relativeTime}`:''}</footer>
          </blockquote>
        </div>
        <button className="review-arrow" aria-label="Next review" onClick={()=>move(1)}>→</button>
      </div>
      <div className="review-dots" aria-label="Choose a review">{reviews.map((item,i)=><button key={item.id || `${item.author}-${i}`} className={i===activeIndex?'active':''} aria-label={`Show review ${i+1}`} aria-current={i===activeIndex?'true':undefined} onClick={()=>{pauseAutoAdvance();setCurrentIndex(i)}}/>)}</div>
      <div className="reviews-source"><a className="review-see-all" href="https://www.google.com/maps/place/?q=place_id:ChIJ4Uo61nlgvocR5W-xo_H_xJk" target="_blank" rel="noreferrer">See all Google reviews</a></div>
    </> : loaded ? <div className="review-loading">Google reviews are temporarily unavailable. <a href="https://www.google.com/maps/place/?q=place_id:ChIJ4Uo61nlgvocR5W-xo_H_xJk" target="_blank" rel="noreferrer">Read them on Google.</a></div> : <div className="review-loading">Loading Google reviews…</div>}
  </section>;
}
