import { get, put } from '@vercel/blob';
import { unstable_cache, revalidatePath, revalidateTag } from 'next/cache';
import { agents as seedAgents, type AgentProfile } from './agents';
import { guides as seedGuides, type Guide } from './guides';

export type AdminLead={
 id:string;createdAt:string;type:string;name:string;email?:string;phone?:string;address?:string;listingId?:string;message?:string;
 status:'new'|'contacted'|'closed';assignedAgent?:string;notes?:string;lastContactedAt?:string;nextFollowUpAt?:string;
};
export type SiteSettings={
 phone:string;address:string;email:string;homepageHeadline:string;officeHours:string;facebook:string;instagram:string;youtube:string;googleBusiness:string;
 defaultTitle:string;defaultDescription:string;ogImage:string;leadNotificationEmail:string;
 heroEyebrow:string;heroDescription:string;localHeading:string;localDescription:string;localImage:string;featuredCount:number;
};
export type AdminTestimonial={id:string;name:string;quote:string;rating:number;source:string;date?:string;featured:boolean;sort:number};
export type AdminData={settings:SiteSettings;agents:AgentProfile[];guides:Guide[];leads:AdminLead[];testimonials:AdminTestimonial[];updatedAt?:string};
const PATH='admin/site-data.json';

const seed:AdminData={
 settings:{
  phone:'(785) 465-2543',address:'512 W Bertrand Ave, St Marys, KS 66536',email:'admin@smre.info',homepageHeadline:'Northeast Kansas Real Estate',
  officeHours:'By appointment',facebook:'',instagram:'',youtube:'',googleBusiness:'',
  defaultTitle:'St. Mary’s Real Estate | SMRE',defaultDescription:'St. Mary’s Real Estate serves St. Marys, Wamego, and the surrounding Topeka–Manhattan market.',ogImage:'',leadNotificationEmail:'admin@smre.info',
  heroEyebrow:'LOCAL REAL ESTATE',heroDescription:'Serving Topeka, Manhattan and surrounding communities.',
  localHeading:'LOCAL KNOWLEDGE. PERSONAL SERVICE.',localDescription:'Our local agents work with buyers and sellers throughout Northeast Kansas, bringing practical market knowledge, straightforward advice, and a personal approach to every transaction. Get to know our team, how we work, and the communities we serve.',
  localImage:'/images/ChatGPT Image Sep 30, 2026, 02_28_25 PM.png',featuredCount:6
 },
 agents:seedAgents,guides:seedGuides,leads:[],
 testimonials:[
  {id:'patrick',name:'Patrick',quote:'Never missed a call from me throughout the entire two-month process.',rating:5,source:'Client review',featured:true,sort:1},
  {id:'jim',name:'Jim',quote:'They walked us through the process and helped us with our first home purchase.',rating:5,source:'Client review',featured:true,sort:2},
  {id:'anne',name:'Anne',quote:'Michael Kirby made my purchase experience very easy for an out-of-state buyer moving to St. Marys.',rating:5,source:'Client review',featured:true,sort:3}
 ]
};

function normalize(data:Partial<AdminData>):AdminData{
 const s={...seed.settings,...(data.settings||{})};
 const agents=(data.agents||seed.agents).map((a:any)=>{
  const seedAgent=seed.agents.find(x=>x.slug===a.slug);
  const merged={...seedAgent,...a};
  // Replace the retired Easy Agent Pro portrait URL for James with the current
  // profile image. Preserve any newer image chosen later in the admin editor.
  if(a.slug==='james-frazier' && typeof a.photo==='string' && a.photo.includes('James-profile-photo-2.jpg')){
   merged.photo=seedAgent?.photo||a.photo;
  }
  return merged;
 });
 const savedGuides=data.guides||seed.guides;
 const guides=savedGuides.map((g:any)=>{
  const seedGuide=seed.guides.find(x=>x.slug===g.slug);
  if(!seedGuide)return g;
  // Versioned editorial updates migrate existing Blob-backed guides once while
  // preserving later edits made through the admin guide editor.
  const merged=seedGuide.contentVersion && (g.contentVersion||0)<seedGuide.contentVersion ? {...g,...seedGuide} : {...seedGuide,...g};
  // Refresh guide imagery independently of editorial content so existing admin edits are preserved.
  if(seedGuide.heroImageVersion && (g.heroImageVersion||0)<seedGuide.heroImageVersion){
   merged.heroImage=seedGuide.heroImage;
   merged.heroImageVersion=seedGuide.heroImageVersion;
  }
  return merged;
 });
 const savedGuideSlugs=new Set(guides.map((g:any)=>g.slug));
 for(const seedGuide of seed.guides){if(seedGuide.contentVersion && !savedGuideSlugs.has(seedGuide.slug))guides.push(seedGuide);}
 const leads=(data.leads||[]).map((l:any)=>({status:'new',...l}));
 const testimonials=(data.testimonials||seed.testimonials).map((t:any)=>({featured:false,sort:99,...t}));
 return {...seed,...data,settings:{...s,featuredCount:Number(s.featuredCount)||6},agents,guides,leads,testimonials};
}

async function read(){
 // Cached reads are suitable for page rendering, but never for lead writes.
 // A stale function cache must not overwrite a newer lead archive.
 const result=await get(PATH,{access:'private',useCache:false});
 if(!result)return null;
 return JSON.parse(await new Response(result.stream).text()) as AdminData;
}
async function readFresh(){
 // Bypass Blob's fetch cache for read-modify-write operations.
 const result=await get(PATH,{access:'private',useCache:false});
 if(!result)return null;
 return JSON.parse(await new Response(result.stream).text()) as AdminData;
}
const readCached=unstable_cache(read,['smre-admin-data'],{revalidate:60,tags:['smre-admin-data']});
export async function getAdminData(){
 const existing=await readCached();
 if(existing)return normalize(existing);
 const data={...seed,updatedAt:new Date().toISOString()};
 await put(PATH,JSON.stringify(data),{access:'private',allowOverwrite:true});
 return data;
}
export async function saveAdminData(input:AdminData){
 const current=await readFresh();
 const incoming=normalize(input);
 const currentLeads=normalize(current||seed).leads;
 const incomingIds=new Set(incoming.leads.map(lead=>lead.id));
 // Admin edits are full-document saves. Preserve leads created after the admin
 // page loaded so an older browser snapshot cannot silently erase new inquiries.
 const leads=[...incoming.leads,...currentLeads.filter(lead=>!incomingIds.has(lead.id))].slice(0,1000);
 const data=normalize({...incoming,leads,updatedAt:new Date().toISOString()});
 await put(PATH,JSON.stringify(data),{access:'private',allowOverwrite:true});
 revalidateTag('smre-admin-data');
 revalidatePath('/agents');
 revalidatePath('/agents/[slug]','page');
 return data;
}
export async function addLead(input:Omit<AdminLead,'id'|'createdAt'|'status'>){
 const current=await readFresh();
 const data=normalize(current||seed);
 const lead:AdminLead={...input,id:crypto.randomUUID(),createdAt:new Date().toISOString(),status:'new'};
 data.leads=[lead,...data.leads].slice(0,1000);
 await saveAdminData(data);
 return lead;
}

// Remove one website-admin lead without changing Follow Up Boss.
export async function deleteAdminLead(id:string){
 const current=await readFresh();
 if(!current) return false;
 const data=normalize(current);
 const nextLeads=data.leads.filter(lead=>lead.id!==id);
 if(nextLeads.length===data.leads.length) return false;
 const next=normalize({...data,leads:nextLeads,updatedAt:new Date().toISOString()});
 await put(PATH,JSON.stringify(next),{access:'private',allowOverwrite:true});
 revalidateTag('smre-admin-data');
 return true;
}


// Bulk-remove website-admin leads without changing Follow Up Boss.
export async function deleteAdminLeads(ids:string[]){
 const uniqueIds=[...new Set(ids.filter(id=>typeof id==='string'&&id.trim()))];
 if(!uniqueIds.length) return 0;
 const current=await readFresh();
 if(!current) return 0;
 const data=normalize(current);
 const idSet=new Set(uniqueIds);
 const nextLeads=data.leads.filter(lead=>!idSet.has(lead.id));
 const deleted=data.leads.length-nextLeads.length;
 if(!deleted) return 0;
 await put(PATH,JSON.stringify(normalize({...data,leads:nextLeads,updatedAt:new Date().toISOString()})),{access:'private',allowOverwrite:true});
 revalidateTag('smre-admin-data');
 return deleted;
}

export async function updateAdminLeads(ids:string[], updates:{status?:AdminLead['status'];assignedAgent?:string|null;nextFollowUpAt?:string|null;notes?:string}){
 const uniqueIds=[...new Set(ids.filter(id=>typeof id==='string'&&id.trim()))];
 if(!uniqueIds.length) return 0;
 const current=await readFresh();
 if(!current) return 0;
 const data=normalize(current);
 const idSet=new Set(uniqueIds);
 let updated=0;
 const leads=data.leads.map(lead=>{
  if(!idSet.has(lead.id)) return lead;
  updated++;
  return {...lead,
   ...(updates.status!==undefined?{status:updates.status}:{}),
   ...(updates.assignedAgent!==undefined?{assignedAgent:updates.assignedAgent||undefined}:{}),
   ...(updates.nextFollowUpAt!==undefined?{nextFollowUpAt:updates.nextFollowUpAt||undefined}:{}),
   ...(updates.notes!==undefined?{notes:updates.notes}:{})
  };
 });
 if(!updated) return 0;
 await put(PATH,JSON.stringify(normalize({...data,leads,updatedAt:new Date().toISOString()})),{access:'private',allowOverwrite:true});
 revalidateTag('smre-admin-data');
 return updated;
}
