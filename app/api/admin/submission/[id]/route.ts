import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-admin';
import { del } from '@vercel/blob';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    const { data, error } = await supabaseAdmin
      .from('submissions')
      .select(`
        *,
        documents (*)
      `)
      .eq('id', id)
      .single();

    if (error) throw error;

    return NextResponse.json({ submission: data });
  } catch (error) {
    console.error('Error fetching submission:', error);
    return NextResponse.json(
      { error: 'Failed to fetch submission' },
      { status: 404 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { status, admin_notes } = body;

    const updateData: any = {};
    if (status) {
      updateData.status = status;
      updateData.reviewed_at = new Date().toISOString();
    }
    if (admin_notes !== undefined) {
      updateData.admin_notes = admin_notes;
    }

    const { data, error } = await supabaseAdmin
      .from('submissions')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ submission: data });
  } catch (error) {
    console.error('Error updating submission:', error);
    return NextResponse.json(
      { error: 'Failed to update submission' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // First, fetch all documents associated with this submission
    const { data: documents, error: fetchError } = await supabaseAdmin
      .from('documents')
      .select('blob_url')
      .eq('submission_id', id);

    if (fetchError) {
      console.error('Error fetching documents:', fetchError);
      throw fetchError;
    }

    // Delete files from Vercel Blob storage
    if (documents && documents.length > 0) {
      const deletePromises = documents.map(async (doc) => {
        try {
          if (doc.blob_url) {
            await del(doc.blob_url);
            console.log('Deleted blob:', doc.blob_url);
          }
        } catch (blobError) {
          console.error('Error deleting blob:', doc.blob_url, blobError);
          // Continue even if blob deletion fails
        }
      });

      await Promise.all(deletePromises);
    }

    // Delete submission (documents will be cascade deleted due to ON DELETE CASCADE)
    const { error } = await supabaseAdmin
      .from('submissions')
      .delete()
      .eq('id', id);

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting submission:', error);
    return NextResponse.json(
      { error: 'Failed to delete submission' },
      { status: 500 }
    );
  }
}
