import { NextResponse } from 'next/server';
import { isAdmin } from '../../../../lib/admin-auth';
import { deleteAdminLead } from '../../../../lib/admin-store';

export async function DELETE(request:Request){
 if(!(await isAdmin())) return NextResponse.json({error:'Unauthorized'},{status:401});
 const id=new URL(request.url).searchParams.get('id')?.trim();
 if(!id) return NextResponse.json({error:'A lead ID is required.'},{status:400});
 const deleted=await deleteAdminLead(id);
 if(!deleted) return NextResponse.json({error:'Lead not found.'},{status:404});
 return NextResponse.json({ok:true});
}
