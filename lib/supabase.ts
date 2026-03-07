import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types for our database tables
export interface Submission {
  id: string;
  created_at: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  case_type: string;
  urgency: string;
  description: string;
  preferred_contact: string;
  status: 'pending' | 'reviewing' | 'contacted' | 'completed' | 'archived';
  reviewed_at?: string;
  reviewed_by?: string;
  admin_notes?: string;
  updated_at: string;
}

export interface Document {
  id: string;
  submission_id: string;
  created_at: string;
  filename: string;
  original_filename: string;
  file_size: number;
  mime_type: string;
  blob_url: string;
  uploaded_at: string;
}

export interface SubmissionWithDocuments extends Submission {
  documents: Document[];
}
