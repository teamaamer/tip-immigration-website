import { NextRequest, NextResponse } from 'next/server';
import { put } from '@vercel/blob';
import { supabaseAdmin } from '@/lib/supabase-admin';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    
    // Extract form fields
    const firstName = formData.get('firstName') as string;
    const lastName = formData.get('lastName') as string;
    const email = formData.get('email') as string;
    const phone = formData.get('phone') as string;
    const caseType = formData.get('caseType') as string;
    const urgency = formData.get('urgency') as string;
    const description = formData.get('description') as string;
    const preferredContact = formData.get('preferredContact') as string;

    // Validate required fields
    if (!firstName || !lastName || !email || !phone || !caseType || !urgency || !description || !preferredContact) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Insert submission into Supabase
    const { data: submission, error: submissionError } = await supabaseAdmin
      .from('submissions')
      .insert({
        first_name: firstName,
        last_name: lastName,
        email,
        phone,
        case_type: caseType,
        urgency,
        description,
        preferred_contact: preferredContact,
        status: 'pending'
      })
      .select()
      .single();

    if (submissionError) {
      console.error('Supabase error:', submissionError);
      return NextResponse.json(
        { error: 'Failed to create submission' },
        { status: 500 }
      );
    }

    // Handle file uploads if any
    const files = formData.getAll('documents') as File[];
    const uploadedDocuments = [];

    if (files && files.length > 0) {
      for (const file of files) {
        if (file.size === 0) continue; // Skip empty files

        // Validate file size (max 10MB)
        if (file.size > 10 * 1024 * 1024) {
          return NextResponse.json(
            { error: `File ${file.name} exceeds 10MB limit` },
            { status: 400 }
          );
        }

        // Validate file type
        const allowedTypes = [
          'application/pdf',
          'application/msword',
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          'image/jpeg',
          'image/jpg',
          'image/png'
        ];

        if (!allowedTypes.includes(file.type)) {
          return NextResponse.json(
            { error: `File ${file.name} has invalid type. Only PDF, DOC, DOCX, JPG, and PNG are allowed.` },
            { status: 400 }
          );
        }

        try {
          // Upload to Vercel Blob with private access
          const filename = `${submission.id}/${Date.now()}-${file.name}`;
          const blob = await put(filename, file, {
            access: 'private',
            addRandomSuffix: false,
          });

          // Store document metadata in Supabase
          const { data: document, error: documentError } = await supabaseAdmin
            .from('documents')
            .insert({
              submission_id: submission.id,
              filename: filename,
              original_filename: file.name,
              file_size: file.size,
              mime_type: file.type,
              blob_url: blob.url
            })
            .select()
            .single();

          if (documentError) {
            console.error('Document insert error:', documentError);
          } else {
            uploadedDocuments.push(document);
          }
        } catch (uploadError) {
          console.error('File upload error:', uploadError);
          return NextResponse.json(
            { error: `Failed to upload file ${file.name}` },
            { status: 500 }
          );
        }
      }
    }

    // TODO: Send email notification to admin
    // You can integrate with services like Resend, SendGrid, or Vercel Email

    return NextResponse.json({
      success: true,
      submission: {
        id: submission.id,
        documentsUploaded: uploadedDocuments.length
      }
    });

  } catch (error) {
    console.error('Request error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
