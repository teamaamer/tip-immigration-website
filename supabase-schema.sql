-- Create submissions table
CREATE TABLE IF NOT EXISTS submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- User Information
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  
  -- Case Details
  case_type TEXT NOT NULL,
  urgency TEXT NOT NULL,
  description TEXT NOT NULL,
  preferred_contact TEXT NOT NULL,
  
  -- Status
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'reviewing', 'contacted', 'completed', 'archived')),
  reviewed_at TIMESTAMP WITH TIME ZONE,
  reviewed_by TEXT,
  admin_notes TEXT,
  
  -- Metadata
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create documents table
CREATE TABLE IF NOT EXISTS documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id UUID NOT NULL REFERENCES submissions(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- File Information
  filename TEXT NOT NULL,
  original_filename TEXT NOT NULL,
  file_size INTEGER NOT NULL,
  mime_type TEXT NOT NULL,
  blob_url TEXT NOT NULL,
  
  -- Metadata
  uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_submissions_created_at ON submissions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_submissions_status ON submissions(status);
CREATE INDEX IF NOT EXISTS idx_submissions_email ON submissions(email);
CREATE INDEX IF NOT EXISTS idx_documents_submission_id ON documents(submission_id);

-- Enable Row Level Security (RLS)
ALTER TABLE submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Enable read access for authenticated users" ON submissions;
DROP POLICY IF EXISTS "Enable insert for all users" ON submissions;
DROP POLICY IF EXISTS "Enable update for authenticated users" ON submissions;
DROP POLICY IF EXISTS "Enable read access for authenticated users" ON documents;
DROP POLICY IF EXISTS "Enable insert for all users" ON documents;

-- Create strict policies - only service role can access
-- This means all access must go through your API routes with the service role key
CREATE POLICY "Service role only - submissions select" ON submissions
  FOR SELECT USING (auth.jwt()->>'role' = 'service_role');

CREATE POLICY "Service role only - submissions insert" ON submissions
  FOR INSERT WITH CHECK (auth.jwt()->>'role' = 'service_role');

CREATE POLICY "Service role only - submissions update" ON submissions
  FOR UPDATE USING (auth.jwt()->>'role' = 'service_role');

CREATE POLICY "Service role only - submissions delete" ON submissions
  FOR DELETE USING (auth.jwt()->>'role' = 'service_role');

CREATE POLICY "Service role only - documents select" ON documents
  FOR SELECT USING (auth.jwt()->>'role' = 'service_role');

CREATE POLICY "Service role only - documents insert" ON documents
  FOR INSERT WITH CHECK (auth.jwt()->>'role' = 'service_role');

CREATE POLICY "Service role only - documents update" ON documents
  FOR UPDATE USING (auth.jwt()->>'role' = 'service_role');

CREATE POLICY "Service role only - documents delete" ON documents
  FOR DELETE USING (auth.jwt()->>'role' = 'service_role');

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_submissions_updated_at
  BEFORE UPDATE ON submissions
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Create view for admin dashboard statistics
CREATE OR REPLACE VIEW submission_stats AS
SELECT 
  COUNT(*) as total_submissions,
  COUNT(*) FILTER (WHERE status = 'pending') as pending_count,
  COUNT(*) FILTER (WHERE status = 'reviewing') as reviewing_count,
  COUNT(*) FILTER (WHERE status = 'contacted') as contacted_count,
  COUNT(*) FILTER (WHERE status = 'completed') as completed_count,
  COUNT(*) FILTER (WHERE created_at >= NOW() - INTERVAL '7 days') as submissions_last_7_days,
  COUNT(*) FILTER (WHERE created_at >= NOW() - INTERVAL '30 days') as submissions_last_30_days
FROM submissions;
