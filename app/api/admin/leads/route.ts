import { NextResponse } from 'next/server';
import { isAdmin } from '../../../lib/admin-auth';
import { deleteAdminLead, deleteAdminLeads, updateAdminLeads } from '../../../lib/admin-store';

export async function DELETE(request:Request){
 if(!(await isAdmin())) return NextResponse.json({error:'Unauthorized'},{status:401});
 const url=new URL(request.url);
 const id=url.searchParams.get('id')?.trim();
 if(id){
  const deleted=await deleteAdminLead(id);
  if(!deleted) return NextResponse.json({error:'Lead not found.'},{status:404});
  return NextResponse.json({ok:true,deleted:1});
 }
 let body:{ids?:unknown}={};
 try{body=await request.json()}catch{}
 if(!Array.isArray(body.ids)||!body.ids.length||body.ids.some(id=>typeof id!=='string'||!id.trim()))
  return NextResponse.json({error:'A list of lead IDs is required.'},{status:400});
 if(body.ids.length>1000) return NextResponse.json({error:'Select no more than 1,000 leads at a time.'},{status:400});
 const deleted=await deleteAdminLeads(body.ids as string[]);
 return NextResponse.json({ok:true,deleted});
}

export async function PATCH(request:Request){
 if(!(await isAdmin())) return NextResponse.json({error:'Unauthorized'},{status:401});
 let body:{ids?:unknown;updates?:unknown};
 try{body=await request.json()}catch{return NextResponse.json({error:'Invalid request body.'},{status:400});}
 if(!Array.isArray(body.ids)||!body.ids.length||body.ids.some(id=>typeof id!=='string'||!id.trim())||body.ids.length>1000)
  return NextResponse.json({error:'Select between 1 and 1,000 leads.'},{status:400});
 if(!body.updates||typeof body.updates!=='object'||Array.isArray(body.updates))
  return NextResponse.json({error:'Bulk edit fields are required.'},{status:400});
 const raw=body.updates as Record<string,unknown>;
 const updates:{status?:'new'|'contacted'|'closed';assignedAgent?:string|null;nextFollowUpAt?:string|null;notes?:string}={};
 if('status' in raw){if(!['new','contacted','closed'].includes(String(raw.status)))return NextResponse.json({error:'Invalid status.'},{status:400});updates.status=raw.status as 'new'|'contacted'|'closed';}
 if('assignedAgent' in raw){if(raw.assignedAgent!==null&&typeof raw.assignedAgent!=='string')return NextResponse.json({error:'Invalid assigned agent.'},{status:400});updates.assignedAgent=raw.assignedAgent as string|null;}
 if('nextFollowUpAt' in raw){if(raw.nextFollowUpAt!==null&&typeof raw.nextFollowUpAt!=='string')return NextResponse.json({error:'Invalid follow-up date.'},{status:400});updates.nextFollowUpAt=raw.nextFollowUpAt as string|null;}
 if('notes' in raw){if(typeof raw.notes!=='string')return NextResponse.json({error:'Notes must be text.'},{status:400});updates.notes=raw.notes.slice(0,5000);}
 if(!Object.keys(updates).length)return NextResponse.json({error:'Choose at least one field to update.'},{status:400});
 const updated=await updateAdminLeads(body.ids as string[],updates);
 return NextResponse.json({ok:true,updated});
}
