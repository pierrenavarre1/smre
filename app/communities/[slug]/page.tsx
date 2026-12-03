import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SharePage } from '../../components/SharePage';

const communityReading:Record<string,{label:string;href:string}[]>={
  'st-marys':[
    {label:'St. Marys Housing Market',href:'/guides/st-marys-housing-market'},
    {label:'Selling a Home in St. Marys',href:'/guides/selling-home-st-marys'},
    {label:'Home Appraisals Explained',href:'/real-estate-blog/3-things-to-know-about-the-home-appraisal'},
    {label:'Preparing and Pricing Your Home for Sale',href:'/real-estate-blog/the-ultimate-guide-to-selling-your-home-quickly'}
  ],
  'wamego':[
    {label:'Wamego Housing Market',href:'/guides/wamego-housing-market'},
    {label:'Buying a Home Between Topeka and Manhattan',href:'/guides/buying-home-between-topeka-and-manhattan'},
    {label:'Home Appraisals Explained',href:'/real-estate-blog/3-things-to-know-about-the-home-appraisal'}
  ],
  'manhattan':[
    {label:'Buying a Home Between Topeka and Manhattan',href:'/guides/buying-home-between-topeka-and-manhattan'},
    {label:'Homebuying Due Diligence',href:'/real-estate-blog/what-is-due-diligence-when-buying-a-home-and-why-its-so-important'},
    {label:'How to Evaluate a Housing Market',href:'/real-estate-blog/top-housing-markets-to-watch-in-2025-where-should-investors-focus'}
  ],
  'topeka':[
    {label:'Buying a Home Between Topeka and Manhattan',href:'/guides/buying-home-between-topeka-and-manhattan'},
    {label:'Homebuying Due Diligence',href:'/real-estate-blog/what-is-due-diligence-when-buying-a-home-and-why-its-so-important'},
    {label:'Preparing and Pricing Your Home for Sale',href:'/real-estate-blog/the-ultimate-guide-to-selling-your-home-quickly'}
  ],
  'rossville':[
    {label:'Buying a Home Between Topeka and Manhattan',href:'/guides/buying-home-between-topeka-and-manhattan'},
    {label:'Homebuying Due Diligence',href:'/real-estate-blog/what-is-due-diligence-when-buying-a-home-and-why-its-so-important'},
    {label:'Preparing and Pricing Your Home for Sale',href:'/real-estate-blog/the-ultimate-guide-to-selling-your-home-quickly'}
  ],
  'silver-lake':[
    {label:'Buying a Home Between Topeka and Manhattan',href:'/guides/buying-home-between-topeka-and-manhattan'},
    {label:'Homebuying Due Diligence',href:'/real-estate-blog/what-is-due-diligence-when-buying-a-home-and-why-its-so-important'},
    {label:'Home Appraisals Explained',href:'/real-estate-blog/3-things-to-know-about-the-home-appraisal'}
  ]
};

type Community = {
  name:string; slug:string; intro:string; localFocus:string; smreFit:string;
  photo:string; photoAlt:string; schools:{label:string;href:string;note?:string}[]; amenities:{label:string;href:string}[]; highlights:string[]; attractions:{label:string;href:string}[]; resources:{label:string;href:string}[];
};

const communities:Community[] = [
 {name:'St. Marys',slug:'st-marys',photo:'/images/communities/Immaculata-1.jpeg',photoAlt:'The Immaculata Catholic Church in St. Marys, Kansas',intro:'St. Marys sits along the Kaw River Valley in Pottawatomie County. Its history reaches back to the Potawatomi mission and the Oregon Trail, and the town still has a distinct identity shaped by its historic sites, local businesses and surrounding countryside. It is also home to our brokerage.',localFocus:'US-24 provides the main east-west route toward Wamego and Topeka, with Manhattan farther west. The area offers a mix of in-town homes, established neighborhoods, rural residences and acreage. For properties outside city limits, buyers may need to look more closely at road access, water service, septic suitability, zoning and the practical costs of maintaining a rural property.',smreFit:'Our roots are here. We know the local market and the questions that often come up with homes, land and rural property in the surrounding area. We work across residential real estate, acreage, land, new construction and investment properties.',schools:[{label:'Kaw Valley USD 321 public schools',href:'https://www.usd321.com/'},{label:'St. Mary’s Academy',href:'https://academy.smac.edu/en',note:'Private school'}],amenities:[{label:'Community HealthCare System - St. Marys Clinic',href:'https://www.chcsks.org/locations/st-marys'},{label:'Riverside Park',href:'https://www.smks.info/riverside.html'},{label:'City utilities and services',href:'https://www.smks.info/utility.html'},{label:'St. Marys city services, businesses and parks',href:'https://www.smks.info/'}],highlights:['The Immaculata','St. Marys Indian Pay Station Museum','Oregon Trail Nature Park'],attractions:[{label:"The Immaculata",href:"https://anewimmaculata.org/"},{label:"St. Marys Indian Pay Station Museum",href:"https://www.nps.gov/places/st-mary-s-mission-and-oregon-trail-nature-park.htm"},{label:"Oregon Trail Nature Park",href:"https://www.travelks.com/listing/oregon-trail-nature-park-and-silo-mural/64447/"},{label:"Sir William’s Hollow",href:"https://www.flinthillsshakespearefestival.com/"},{label:"World War I Memorial Arch",href:"https://savethearch.org/"},{label:"Riverside Park",href:"https://www.smks.info/riverside.html"},{label:"Sugar Creek Country Store",href:"https://sugarcreekcountrystore.com/"},{label:"The Pilgrims Keep",href:"https://www.pilgrimskeep.com/"},{label:"Downtown St. Marys",href:"https://www.smks.info/"} ],resources:[{label:'City of St. Marys',href:'https://www.smks.info/'},{label:'Pottawatomie County GIS',href:'https://www.pottcounty.org/153/Geographic-Information-Systems-GIS'},{label:'County Planning & Zoning',href:'https://www.pottcounty.org/161/Planning-Zoning-Office'},{label:'St. Marys history and museums',href:'https://www.pottcounty.org/604/Historical-Societies-Museums'}]},
 {name:'Wamego',slug:'wamego',photo:'/images/communities/Windmill-1.jpeg',photoAlt:'The historic Dutch windmill in Wamego City Park, Kansas',intro:'Wamego is a Pottawatomie County community along the Kansas River, known for its historic downtown, City Park and Oz-themed attractions. The Dutch Mill, Oz Museum and Columbian Theatre give the town a recognizable identity, while its location between Manhattan and Topeka makes it a regional hub for nearby communities.',localFocus:'US-24 connects Wamego with both Manhattan and Topeka, making it a practical location for buyers who travel in either direction. Wamego has established residential neighborhoods, newer homes and rural properties nearby. The city park and downtown are central community features. Buyers comparing in-town and out-of-town properties should pay attention to utility arrangements, access, lot characteristics and the services available at each location.',smreFit:'Our St. Marys office is nearby, and our agents regularly work throughout this part of the Kaw Valley. We can help compare homes in town with acreage and rural properties outside city limits, and explain the property-specific details that deserve a closer look.',schools:[{label:'Wamego USD 320 public schools',href:'https://www.usd320.com/'},{label:'Manhattan Catholic Schools',href:'https://www.manhattancatholicschools.org/',note:'Nearby private option'},{label:'Flint Hills Christian School',href:'https://flinthillschristianschool.com/',note:'Nearby private option'}],amenities:[{label:'Wamego Health Center',href:'https://wamegohealthcenter.org/'},{label:'Wamego parks and recreation',href:'https://www.wamego.org/parks'},{label:'Wamego Public Library',href:'https://wamego.lib.nckls.org/'},{label:'Downtown Wamego shopping, dining and city information',href:'https://www.wamego.org/'}],highlights:['Schonhoff Dutch Mill and Wamego City Park','OZ Museum and Yellow Brick Road','Columbian Theatre'],attractions:[{label:"Wamego Historical Museum and Prairie Village",href:"https://www.wamegohistoricalmuseum.org/"},{label:"Totos Around Town",href:"https://www.visitwamego.com/explore"},{label:"Mount Mitchell",href:"https://www.visitwamego.com/explore"},{label:"Kansas River access",href:"https://www.wamego.org/parks"},{label:"Splash Park and Aquatic Center",href:"https://www.wamego.org/parks"} ],resources:[{label:'City of Wamego',href:'https://www.wamego.org/'},{label:'Wamego parks and recreation',href:'https://www.wamego.org/parks'},{label:'Visit Wamego',href:'https://www.visitwamego.com/'},{label:'Moving to Wamego',href:'https://www.wamego.org/moving-to-wamego'}]},
 {name:'Manhattan',slug:'manhattan',photo:'/images/communities/K-State%20Stadium.jpeg',photoAlt:'Bill Snyder Family Stadium at Kansas State University in Manhattan, Kansas',intro:'Manhattan, often called the Little Apple, is a university city shaped by Kansas State University, Fort Riley and the Flint Hills landscape. Downtown and Aggieville offer distinct business and entertainment districts, while parks, trails and Tuttle Creek provide access to outdoor recreation.',localFocus:'I-70 and US-24 provide regional connections toward Wamego, St. Marys and Topeka. The housing market includes university-area rentals and homes, established neighborhoods, newer subdivisions and properties on the edge of town. Commute patterns, school preferences, neighborhood setting and proximity to campus or Fort Riley can all influence which locations make sense for a buyer.',smreFit:'We serve the broader Topeka-to-Manhattan corridor and work with buyers and sellers across a range of property types. Whether you are considering a home in town, land or a rural property outside Manhattan, we can help you evaluate the details and local market context.',schools:[{label:'Manhattan-Ogden USD 383 public schools',href:'https://usd383.org/'},{label:'Manhattan Catholic Schools',href:'https://www.manhattancatholicschools.org/',note:'Private school, Pre-K through grade 8'},{label:'Flint Hills Christian School',href:'https://flinthillschristianschool.com/',note:'Private school, Pre-K through grade 12'}],amenities:[{label:'Ascension Via Christi Hospital',href:'https://healthcare.ascension.org/en/locations/kansas/kswic/manhattan-ascension-via-christi-hospital-in-manhattan'},{label:'Manhattan parks and recreation',href:'https://www.mhkprd.com/'},{label:'Aggieville and downtown businesses',href:'https://www.visitmanhattanks.org/'},{label:'Tuttle Creek State Park',href:'https://ksoutdoors.com/State-Parks/Locations/Tuttle-Creek'}],highlights:['Kansas State University and Bill Snyder Family Stadium','Aggieville and downtown Manhattan','Flint Hills Discovery Center'],attractions:[{label:"Konza Prairie Biological Station",href:"https://keep.konza.k-state.edu/visit/"},{label:"Sunset Zoo",href:"https://www.sunsetzoo.com/"},{label:"Tuttle Creek Lake and State Park",href:"https://ksoutdoors.com/State-Parks/Locations/Tuttle-Creek"},{label:"K-State Gardens and Insect Zoo",href:"https://www.k-state.edu/gardens/"},{label:"Museum of Art + Light",href:"https://artlightmuseum.org/"} ],resources:[{label:'City of Manhattan',href:'https://www.cityofmhk.com/'},{label:'Riley County',href:'https://www.rileycountyks.gov/'},{label:'Visit Manhattan',href:'https://www.visitmanhattanks.org/'},{label:'Kansas State University',href:'https://www.k-state.edu/'}]},
 {name:'Topeka',slug:'topeka',photo:'/images/communities/KS%20Capitol.jpeg',photoAlt:'Kansas State Capitol in Topeka, photographed by Elli and released under CC0',intro:'Topeka is Kansas’s capital city, with a wide range of established neighborhoods, historic districts, employers and public amenities. The State Capitol, NOTO Arts District, Gage Park and Lake Shawnee are among the places that give the city its character.',localFocus:'I-70, US-75 and US-24 connect Topeka with surrounding communities, including Wamego, St. Marys and Manhattan. Topeka offers a broad mix of housing, from older homes in established neighborhoods to newer construction and properties on the edge of the city. Location, condition, improvements, lot size and current competition all matter when evaluating a property or planning a sale.',smreFit:'Our team works throughout the Topeka-to-Manhattan region. We bring experience with residential homes, land, acreage, rural properties and investment opportunities, with straightforward communication and attention to the details of each transaction.',schools:[{label:'Topeka Public Schools USD 501',href:'https://www.topekapublicschools.net/'},{label:'Seaman USD 345',href:'https://www.seamanschools.org/'},{label:'Auburn-Washburn USD 437',href:'https://usd437.org/'},{label:'Shawnee Heights USD 450',href:'https://www.usd450.net/',note:'Topeka-area district'},{label:'Cair Paravel Latin School',href:'https://cpls.org/',note:'Private school'},{label:'Hayden Catholic High School',href:'https://haydencatholic.org/',note:'Private school'},{label:'Topeka Collegiate',href:'https://www.topekacollegiate.org/',note:'Private school'}],amenities:[{label:'Stormont Vail Health',href:'https://www.stormontvail.org/'},{label:'The University of Kansas Health System St. Francis Campus',href:'https://kutopeka.com/'},{label:'Shawnee County parks and trails',href:'https://parks.snco.us/317/Parks-Trails'},{label:'Downtown Topeka and NOTO',href:'https://www.visittopeka.com/'}],highlights:['Kansas State Capitol','Brown v. Board of Education National Historic Site','NOTO Arts District'],attractions:[{label:"Gage Park and Topeka Zoo",href:"https://parks.snco.us/179/Gage-Park"},{label:"Lake Shawnee and Ted Ensley Gardens",href:"https://parks.snco.us/Ted-Ensley-Gardens-1"},{label:"Combat Air Museum",href:"https://www.combatairmuseum.org/"},{label:"Kansas Museum of History",href:"https://www.kansashistory.gov/"},{label:"Old Prairie Town at Ward-Meade",href:"https://parks.snco.us/28"} ],resources:[{label:'City of Topeka',href:'https://www.topeka.org/'},{label:'Shawnee County',href:'https://www.snco.gov/'},{label:'Visit Topeka',href:'https://www.visittopeka.com/'},{label:'Shawnee County parks and trails',href:'https://parks.snco.gov/317/Parks-Trails'}]},
 {name:'Rossville',slug:'rossville',photo:'/images/communities/Rossville%20Park.jpeg',photoAlt:'Rossville City Park in Rossville, Kansas',intro:'Rossville is a small Shawnee County community near the junction of US-24 and I-70. Its local identity is closely tied to its parks, schools, community organizations and long-running traditions, with rural homes and open country close by.',localFocus:'Rossville buyers may be looking for an in-town home, more room for a household, or a rural property nearby. Depending on the property, it is worth checking utility service, outbuildings, access, lot size and the condition of major systems before making a decision.',smreFit:'We understand the questions that come with buying and selling in smaller communities and rural areas. Our team works with homes, acreage, land and rural properties, and can help you sort through the details that affect a property’s use and value.',schools:[{label:'Kaw Valley USD 321 public schools',href:'https://www.usd321.com/'},{label:'Rossville Grade School',href:'https://www.usd321.com/o/rossvillegrade'},{label:'Rossville Junior/Senior High School',href:'https://www.usd321.com/o/rossvillejrsrhigh'},{label:'St. Mary’s Academy',href:'https://academy.smac.edu/en',note:'Nearby private K-12 option in St. Marys'}],amenities:[{label:'Community HealthCare System - St. Marys Clinic',href:'https://www.chcsks.org/locations/st-marys'},{label:'Rossville health services, dentist and pharmacy',href:'https://www.rossvillekansas.us/community-information'},{label:'Rossville Healthcare & Rehabilitation Center',href:'https://rossvillehrc.com/'},{label:'Rossville City Park and walking trails',href:'https://www.rossvillekansas.us/city-park'},{label:'Rossville Community Library',href:'https://snco.gov/visitinfo/learning.php'},{label:'Rossville businesses, shopping and dining',href:'https://www.rossvillekansas.us/business-directory'}],highlights:['Rossville City Park','Joe Campbell Memorial Stadium','Kaw Valley schools and community life'],attractions:[{label:"Rossville City Park walking trails",href:"https://www.rossvillekansas.us/city-park"},{label:"Historic Joe Campbell Memorial Stadium",href:"https://www.rossvillekansas.us/city-park"},{label:"Local community events and organizations",href:"https://www.rossvillekansas.us/"} ],resources:[{label:'City of Rossville',href:'https://www.rossvillekansas.us/'},{label:'Rossville parks and trails',href:'https://www.rossvillekansas.us/city-park'},{label:'Rossville community information',href:'https://www.rossvillekansas.us/community-information'},{label:'Kaw Valley USD 321',href:'https://www.kawvalley.k12.ks.us/'}]},
 {name:'Silver Lake',slug:'silver-lake',photo:'/images/communities/Silver%20Lake%20Historic%20Building.jpeg',photoAlt:'Historic Indian Agency House near Silver Lake, Kansas, documented by the Historic American Buildings Survey in 1958',intro:'Silver Lake is northwest of Topeka in Shawnee County. The community has a small-town setting, local businesses and a strong connection to the surrounding Kansas River area. Its location also puts Topeka services and amenities within reach.',localFocus:'Silver Lake is approximately eight miles west of Topeka along US-24. The area includes established homes in town and rural properties in the surrounding countryside. For buyers, it helps to compare the convenience of an in-town location with the space and property-specific considerations of rural living. Utility service, access and lot characteristics are important details to confirm.',smreFit:'Our brokerage is based in nearby St. Marys and serves buyers and sellers across the region. We work with residential homes, rural properties, land and acreage, and can help you understand the details that matter for a particular property.',schools:[{label:'Silver Lake USD 372 public schools',href:'https://www.silverlakeschools.org/'},{label:'Topeka-area private school options',href:'https://choosetopeka.com/k-12-education-options/',note:'Regional options'}],amenities:[{label:'Silver Lake businesses, shopping and dining',href:'https://www.silverlakeks.gov/business-directory'},{label:'Silver Lake Community Center',href:'https://www.silverlakeks.gov/silver-lake-community-center'},{label:'Silver Lake Public Library',href:'https://snco.gov/visitinfo/learning.php'},{label:'Shawnee County parks and trails',href:'https://parks.snco.us/317/Parks-Trails'},{label:'Topeka healthcare providers',href:'https://choosetopeka.com/healthcare/'}],highlights:['Silver Lake downtown and community mural','Kansas River recreation','Small-town living near Topeka'],attractions:[{label:"Historic Indian Agency House",href:"https://www.loc.gov/item/ks0038/"},{label:"Kansas River access and nearby outdoor recreation",href:"https://www.visittopeka.com/plan/trip-ideas/free-fun/"},{label:"Silver Lake community events and local businesses",href:"https://www.silverlakeks.gov/"} ],resources:[{label:'City of Silver Lake',href:'https://www.silverlakeks.gov/'},{label:'New to Silver Lake',href:'https://www.silverlakeks.gov/'},{label:'Kansas Tourism: Silver Lake',href:'https://www.travelks.com/places-to-visit/cities/silver-lake/'},{label:'Shawnee County parks and trails',href:'https://parks.snco.gov/317/Parks-Trails'}]}
];

export function generateStaticParams(){return communities.map(({slug})=>({slug}));}
export const dynamicParams=false;

export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const community=communities.find(item=>item.slug===slug); if(!community)return {};
 const title=`${community.name}, KS Real Estate | Homes & Land`;
 const description=`Explore ${community.name}, Kansas, local information, property listings and real estate guidance from St. Mary’s Real Estate.`;
 const url=`https://www.smre.info/communities/${community.slug}`;
 return {title,description,alternates:{canonical:url},openGraph:{type:'website',siteName:'St. Mary’s Real Estate',title,description,url,images:[{url:community.photo,alt:community.photoAlt}]},twitter:{card:'summary',title,description}};
}

export default async function CommunityPage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const community=communities.find(item=>item.slug===slug); if(!community)notFound();
 const listingsHref=`/listings?city=${encodeURIComponent(community.name)}`;
 const schema={
  '@context':'https://schema.org',
  '@type':'RealEstateAgent',
  name:'St. Mary’s Real Estate',
  alternateName:'SMRE',
  url:'https://www.smre.info',
  telephone:'+1-785-465-2543',
  address:{'@type':'PostalAddress',streetAddress:'512 W Bertrand Ave',addressLocality:'St. Marys',addressRegion:'KS',postalCode:'66536',addressCountry:'US'},
  areaServed:['St. Marys','Wamego','Rossville','Silver Lake','Manhattan','Topeka'].map(name=>({'@type':'City',name,containedInPlace:{'@type':'State',name:'Kansas'}})),
  knowsAbout:['Residential real estate','Land and acreage','Rural properties','New construction','Commercial real estate','Real estate investments']
 };
 return <section className="community-detail">
  <style>{`
   .community-detail{padding-bottom:76px}
   .community-hero{display:grid;grid-template-columns:1fr 1fr;min-height:390px;background:#f5f2eb}.community-hero-no-photo{grid-template-columns:1fr}
   .community-hero-copy{padding:70px max(28px,calc((100vw - 1160px)/2)) 64px max(28px,calc((100vw - 1160px)/2));align-self:center}
   .community-hero-copy h1{font:400 clamp(40px,5vw,62px)/1.04 var(--serif);letter-spacing:-.04em;margin:0 0 18px;color:var(--navy)}
   .community-hero-copy>p:last-child{font-size:16px;line-height:1.8;color:#4d5663;max-width:610px;margin:0}
   .community-hero-photo{min-height:390px;background-size:cover;background-position:center;position:relative}.community-photo-credit{position:absolute;right:14px;bottom:8px;margin:0;padding:4px 7px;text-align:right;font-size:10px;line-height:1.4;color:#fff;background:rgba(0,0,0,.48);border-radius:2px;text-shadow:0 1px 2px rgba(0,0,0,.35)}.community-photo-credit a{color:inherit;text-decoration:underline}.community-hero-photo[aria-label*='public-domain']{filter:brightness(1.22)}
   .community-content{max-width:1120px;margin:0 auto;padding:0 26px}
   .community-facts{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin:38px 0 52px}
   .community-fact{padding:18px 20px;border-top:2px solid #c7a66a;background:#faf9f6;font:15px/1.55 var(--serif);color:var(--navy)}
   .community-attractions{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px 24px;margin-top:18px}
   .community-info-grid{display:grid;grid-template-columns:1fr 1fr;gap:22px;margin:0 0 42px}
   .community-info-panel{padding:24px 26px;background:#faf9f6;border-top:2px solid #c7a66a}
   .community-info-panel h2{font:400 27px/1.15 var(--serif);color:var(--navy);margin:0 0 14px}
   .community-info-panel ul{list-style:none;margin:0;padding:0;display:grid;gap:9px}
   .community-info-panel li{font-size:13px;line-height:1.5;color:#59616c}
   .community-info-panel a{color:var(--navy);font-weight:650;text-decoration:underline;text-underline-offset:2px}
   .community-info-panel small{display:block;color:#737b85;font-size:11px;margin-top:2px}
   .community-attractions a{padding:11px 0;border-bottom:1px solid #d9dce1;font-size:13px;line-height:1.5;color:#4d5663;text-decoration:none}.community-attractions a:hover{color:var(--navy);text-decoration:underline}
   .community-reading{padding:30px 32px;margin:0 0 38px;border:1px solid #d9dce1;background:#fff}
   .community-reading h2{font:400 30px/1.15 var(--serif);color:var(--navy);margin:0 0 8px}
   .community-reading>p{font-size:14px;line-height:1.7;color:#5c6470;margin:0 0 16px}
   .community-reading-links{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 22px}
   .community-reading-links a{display:block;padding:12px 0;border-bottom:1px solid #e2e5e8;color:var(--navy);font-size:14px;font-weight:650;line-height:1.45;text-decoration:none}
   .community-reading-links a:hover{text-decoration:underline;text-underline-offset:3px}
   .community-listings{background:var(--navy);border:0;color:#fff}
   .community-listings h2{color:#fff}
   .community-listings p{color:#fff;opacity:.84}
   .community-listings .button{background:#fff;color:var(--navy);min-width:190px}
   .community-columns{display:grid;grid-template-columns:1fr 1fr;gap:64px;margin-bottom:48px}
   .community-columns h2,.community-local-links h2,.community-next h2{font:400 clamp(28px,3vw,36px)/1.12 var(--serif);letter-spacing:-.025em;margin:0 0 14px;color:var(--navy)}
   .community-columns p:not(.eyebrow){font-size:15px;line-height:1.85;color:#5c6470;margin:0}
   .community-links-panel{padding:32px;background:#f5f2eb;margin-bottom:42px}
   .community-links-panel .eyebrow{margin-bottom:10px}
   .community-resource-links{display:grid;grid-template-columns:repeat(2,1fr);gap:12px 28px;margin-top:20px}
   .community-resource-links a{padding:12px 0;border-bottom:1px solid #d9d4c9;text-decoration:none;color:var(--navy);font-size:14px;font-weight:650}
   .community-resource-links a:hover{text-decoration:underline}
   .community-listings{display:flex;align-items:center;justify-content:space-between;gap:32px;padding:30px 32px;border:1px solid #d9dce1;margin-bottom:38px}
   .community-listings h2{font:400 32px/1.1 var(--serif);margin:0 0 8px;color:#fff}
   .community-listings p{font-size:16px;line-height:1.65;color:#fff;margin:0;opacity:1;max-width:620px}
   .community-listings .button{flex:0 0 auto;align-self:center;margin:0}
   .community-next{display:grid;grid-template-columns:1fr 1fr;gap:18px;padding:0 0 38px;border-bottom:1px solid #d9dce1}.community-next section{padding:26px 28px;background:#f5f2eb;border-top:3px solid #c7a66a}.community-next .community-action{display:inline-flex;align-items:center;justify-content:center;margin-top:14px;padding:13px 20px;min-height:48px;background:var(--navy);color:#fff;text-decoration:none;font-size:14px;font-weight:700;letter-spacing:.01em}.community-next .community-action:hover{background:#242b62}
   .community-next p{font-size:14px;line-height:1.7;color:#5c6470}
   .community-more{padding-top:38px}
   .community-more .tag-list{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}
   .community-more .tag-list a{border:1px solid #d9dce1;border-radius:30px;padding:9px 14px;color:var(--navy);text-decoration:none;font-size:13px}
   .community-more .tag-list a:hover{background:#f5f2eb}
   .community-footer-links{font-size:14px;color:#5c6470;margin-top:28px}
   @media(max-width:760px){.community-reading{padding:24px 20px}.community-reading-links{grid-template-columns:1fr}.community-hero{grid-template-columns:1fr}.community-hero-copy{padding:48px 24px 34px}.community-hero-photo{min-height:240px;order:-1}.community-content{padding:0 20px}.community-facts{grid-template-columns:1fr;margin:26px 0 24px;gap:8px}.community-attractions{grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 16px}.community-columns{grid-template-columns:1fr;gap:30px;margin-bottom:34px}.community-info-grid{grid-template-columns:1fr;gap:12px}.community-info-panel{padding:22px 20px}.community-links-panel{padding:24px 20px}.community-resource-links{grid-template-columns:1fr}.community-listings{align-items:stretch;flex-direction:column;padding:22px;gap:16px}.community-listings>div{width:100%}.community-listings h2{font-size:28px;line-height:1.15}.community-listings p{font-size:15px;line-height:1.55}.community-listings .button{width:100%;min-height:48px;display:flex;align-items:center;justify-content:center}.community-attractions{grid-template-columns:1fr;gap:8px}.community-attractions a,.community-resource-links a{display:flex;align-items:center;min-height:46px;padding:12px 14px;background:#fff;border:1px solid #e0ded8;font-size:14px;line-height:1.4}.community-attractions a:after,.community-resource-links a:after{content:"";display:none}.community-resource-links{gap:8px}.community-links-panel{padding:22px 18px}.community-next{grid-template-columns:1fr;gap:12px}.community-next section{padding:22px 20px}.community-next .community-action{display:flex;width:100%;margin-top:16px;min-height:48px}}
  `}</style>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}} />
  <section className={`community-hero${community.photo?'':' community-hero-no-photo'}`}>
   <div className="community-hero-copy"><h1>{community.name}, Kansas</h1><SharePage title={`${community.name}, Kansas | St. Mary’s Real Estate`} description={community.intro}/><p>{community.intro}</p></div>
   {community.photo&&<div className="community-hero-photo" role="img" aria-label={community.photoAlt} style={{backgroundImage:`url("${community.photo}")`}}>
    {community.slug==="wamego"&&<p className="community-photo-credit">Photo: Bhall87, <a href="https://commons.wikimedia.org/wiki/File:Wamego_Windmill.JPG" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>, licensed under <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>.</p>}
    {community.slug==="manhattan"&&<p className="community-photo-credit">Photo: Matt Aksamit, <a href="https://commons.wikimedia.org/wiki/File:Bill_Snyder_Family_Stadium.jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>, released into the public domain by the photographer.</p>}
    {community.slug==="topeka"&&<p className="community-photo-credit">Photo: Elli, <a href="https://commons.wikimedia.org/wiki/File:Kansas_State_Capitol_(March_17,_2023)_02.jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>, released under <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener noreferrer">CC0 1.0</a>.</p>}
    {community.slug==="silver-lake"&&<p className="community-photo-credit">Photo: Historic American Buildings Survey, <a href="https://www.loc.gov/item/ks0038/" target="_blank" rel="noopener noreferrer">Library of Congress</a>. Government work; no known restrictions on use.</p>}
   </div>}
  </section>

  <div className="community-content">
   <div className="community-facts">{community.highlights.map(item=><div className="community-fact" key={item}>{item}</div>)}</div>
   <section className="community-listings"><div><h2>Explore properties in {community.name}</h2><p>See homes, land and other properties currently listed in {community.name}, Kansas.</p></div><Link className="button button-dark" href={listingsHref}>See {community.name} Properties</Link></section>
   <div className="community-columns">
    <section><h2>Buying or selling in {community.name}</h2><p>{community.localFocus}</p></section>
    <section><h2>Local guidance, practical advice</h2><p>{community.smreFit}</p></section>
   </div>
   <section className="community-reading"><h2>Real estate articles for {community.name} buyers and sellers</h2><p>Local market information and practical advice to help you make informed property decisions.</p><div className="community-reading-links">{(communityReading[community.slug]||[]).map(item=><Link key={item.href} href={item.href}>{item.label} →</Link>)}</div></section>
   <div className="community-info-grid">
    <section className="community-info-panel"><h2>Schools</h2><ul>{community.schools.map(item=><li key={item.label}><a href={item.href} target="_blank" rel="noopener noreferrer">{item.label}</a>{item.note&&<small>{item.note}</small>}</li>)}</ul><p className="community-footer-links">School attendance areas and enrollment eligibility depend on the property address. Confirm directly with the district.</p></section>
    <section className="community-info-panel"><h2>Healthcare, parks & amenities</h2><ul>{community.amenities.map(item=><li key={item.label}><a href={item.href} target="_blank" rel="noopener noreferrer">{item.label}</a></li>)}</ul></section>
   </div>
   <section className="community-links-panel community-local-links">
    <h2>Get to know {community.name}</h2>
    <div className="community-attractions">{community.attractions.map(item=><a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer">{item.label}</a>)}</div>
    <h3 className="eyebrow" style={{marginTop:30}}>Useful local links</h3>
    <div className="community-resource-links">{community.resources.map(item=><a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer">{item.label}</a>)}</div>
    <p className="community-footer-links">Find more government offices, schools, property information and local services on the <Link href="/local-resources">Local Resources</Link>.</p>
   </section>
   
   <div className="community-next">
    <section><h2>Thinking about selling?</h2><p>Get a local perspective on your property’s value and what to expect from the selling process.</p><Link className="community-action" href="/valuation">What’s My Home Worth?</Link></section>
    <section><h2>Talk it through</h2><p>Tell us what you are looking for and we can help you figure out a sensible next step.</p><Link className="community-action" href="/contact">Contact Us</Link></section>
   </div>
   <section className="community-more"><h2>Nearby communities</h2><div className="tag-list">{communities.filter(item=>item.slug!==community.slug).map(item=><Link key={item.slug} href={`/communities/${item.slug}`}>{item.name}, KS</Link>)}</div><p className="community-footer-links">For practical information about buying, selling and owning property, browse our <Link href="/guides">real estate guides</Link>.</p></section>
  </div>
 </section>;
}
