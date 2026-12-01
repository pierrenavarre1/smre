import { NextResponse } from 'next/server';

type Review = { author:string; rating:number; text:string; relativeTime?:string; id?:string };

const EXCLUDED_REVIEW = 'Amazing experience, great customer service! Awesome people and great quality product!';

function cleanReviews(reviews:Review[], limit=20){
  return reviews
    .filter((review)=>review.text.trim().length>0 && review.text.trim()!==EXCLUDED_REVIEW)
    .slice(0,limit);
}

async function getBusinessProfileReviews(){
  const clientId=process.env.GOOGLE_BUSINESS_CLIENT_ID;
  const clientSecret=process.env.GOOGLE_BUSINESS_CLIENT_SECRET;
  const refreshToken=process.env.GOOGLE_BUSINESS_REFRESH_TOKEN;
  const accountId=process.env.GOOGLE_BUSINESS_ACCOUNT_ID;
  const locationId=process.env.GOOGLE_BUSINESS_LOCATION_ID;
  if(!clientId||!clientSecret||!refreshToken||!accountId||!locationId)return null;

  try{
    const tokenResponse=await fetch('https://oauth2.googleapis.com/token',{
      method:'POST',
      headers:{'Content-Type':'application/x-www-form-urlencoded'},
      body:new URLSearchParams({
        client_id:clientId,
        client_secret:clientSecret,
        refresh_token:refreshToken,
        grant_type:'refresh_token',
      }),
      cache:'no-store',
    });
    if(!tokenResponse.ok){
      console.error('Google Business Profile token refresh failed',tokenResponse.status);
      return null;
    }
    const tokenData=await tokenResponse.json();
    const parent=`accounts/${accountId.replace(/^accounts\\//,'')}/locations/${locationId.replace(/^locations\\//,'')}`;
    const url=new URL(`https://mybusiness.googleapis.com/v4/${parent}/reviews`);
    url.searchParams.set('pageSize','50');
    url.searchParams.set('orderBy','updateTime desc');
    const response=await fetch(url.toString(),{
      headers:{Authorization:`Bearer ${tokenData.access_token}`},
      next:{revalidate:3600},
    });
    if(!response.ok){
      console.error('Google Business Profile reviews request failed',response.status,await response.text());
      return null;
    }
    const data=await response.json();
    const reviews=cleanReviews((data.reviews||[]).map((r:any)=>({
      id:r.reviewId,
      author:r.reviewer?.displayName||'Google reviewer',
      rating:r.starRating==='FIVE'?5:r.starRating==='FOUR'?4:r.starRating==='THREE'?3:r.starRating==='TWO'?2:1,
      text:r.comment||'',
      relativeTime:r.createTime?new Date(r.createTime).toLocaleDateString('en-US',{month:'short',year:'numeric'}):'',
    })));
    return {
      rating:data.averageRating||0,
      userRatingCount:data.totalReviewCount||0,
      reviews,
      live:true,
      source:'google-business-profile',
    };
  }catch(error){
    console.error('Google Business Profile review fetch failed',error);
    return null;
  }
}

async function getPlacesReviews(){
  const key=process.env.GOOGLE_PLACES_API_KEY;
  const placeId=process.env.GOOGLE_PLACE_ID || 'ChIJ4Uo61nlgvocR5W-xo_H_xJk';
  if(!key) return null;

  // The legacy Places Details endpoint can sort its five returned reviews by
  // recency. Fall back to Places API (New) if Legacy is not enabled for this key.
  try{
    const legacyUrl=new URL('https://maps.googleapis.com/maps/api/place/details/json');
    legacyUrl.searchParams.set('place_id',placeId);
    legacyUrl.searchParams.set('fields','rating,user_ratings_total,reviews,url');
    legacyUrl.searchParams.set('reviews_sort','newest');
    legacyUrl.searchParams.set('key',key);
    const legacyResponse=await fetch(legacyUrl.toString(),{next:{revalidate:3600}});
    if(legacyResponse.ok){
      const legacyData=await legacyResponse.json();
      if(legacyData.status==='OK'&&legacyData.result){
        const result=legacyData.result;
        return {
          rating:result.rating||0,
          userRatingCount:result.user_ratings_total||0,
          googleMapsUri:result.url||`https://www.google.com/maps/place/?q=place_id:${placeId}`,
          reviews:cleanReviews((result.reviews||[]).map((r:any)=>({
            id:r.time?String(r.time):undefined,
            author:r.author_name||'Google reviewer',
            rating:r.rating||5,
            text:r.text||'',
            relativeTime:r.relative_time_description||'',
          }))),
          live:true,
          source:'google-places-newest',
        };
      }
    }
  }catch(error){
    console.error('Google Places newest-review request failed',error);
  }

  try{
    const response=await fetch(
      `https://places.googleapis.com/v1/places/${placeId}?languageCode=en`,
      {
        headers:{
          'X-Goog-Api-Key':key,
          'X-Goog-FieldMask':'reviews,rating,userRatingCount,googleMapsUri',
        },
        next:{revalidate:3600},
      }
    );
    if(!response.ok){
      console.error('Google Places request failed',response.status,await response.text());
      return null;
    }
    const data=await response.json();
    const reviews=cleanReviews((data.reviews||[]).map((r:any)=>({
      id:r.name,
      author:r.authorAttribution?.displayName || 'Google reviewer',
      rating:r.rating || 5,
      text:r.text?.text || '',
      relativeTime:r.relativePublishTimeDescription || '',
    })));
    return {
      rating:data.rating||0,
      userRatingCount:data.userRatingCount||0,
      googleMapsUri:data.googleMapsUri || `https://www.google.com/maps/place/?q=place_id:${placeId}`,
      reviews,
      live:true,
      source:'google-places',
    };
  }catch(error){
    console.error('Google Places review fetch failed',error);
    return null;
  }
}

export async function GET(){
  try{
    const reviews=await getBusinessProfileReviews() || await getPlacesReviews();

    if(reviews){
      return NextResponse.json({...reviews,live:true});
    }

    return NextResponse.json(
      {reviews:[],error:'Google review access is not configured.'},
      {status:200}
    );
  }catch(error){
    console.error('Google review fetch failed',error);
    return NextResponse.json(
      {reviews:[],error:'Unable to load Google reviews.'},
      {status:200}
    );
  }
}
