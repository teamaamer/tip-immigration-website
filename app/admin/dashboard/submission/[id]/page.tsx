'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import type { SubmissionWithDocuments } from '@/lib/supabase';
import Dialog from '@/app/components/Dialog';

export default function SubmissionDetail() {
  const params = useParams();
  const router = useRouter();
  const [submission, setSubmission] = useState<SubmissionWithDocuments | null>(null);
  const [loading, setLoading] = useState(true);
  const [adminNotes, setAdminNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    if (params.id) {
      fetchSubmission();
    }
  }, [params.id]);

  const fetchSubmission = async () => {
    try {
      const response = await fetch(`/api/admin/submission/${params.id}`, {
        credentials: 'include'
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('API Error:', response.status, errorData);
        
        if (response.status === 401) {
          // Session expired, redirect to login
          router.push('/admin');
          return;
        }
        
        throw new Error(errorData.error || 'Failed to fetch submission');
      }
      
      const { submission: data } = await response.json();

      setSubmission(data);
      setAdminNotes(data.admin_notes || '');
    } catch (error) {
      console.error('Error fetching submission:', error);
      alert('Failed to load submission. Please try logging in again.');
    } finally {
      setLoading(false);
    }
  };

  const saveNotes = async () => {
    if (!submission) return;

    setSaving(true);
    try {
      const response = await fetch(`/api/admin/submission/${submission.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ admin_notes: adminNotes }),
      });

      if (!response.ok) throw new Error('Failed to save notes');

      setSuccessMessage('Notes saved successfully');
    } catch (error) {
      console.error('Error saving notes:', error);
      setSuccessMessage('Failed to save notes');
    } finally {
      setSaving(false);
    }
  };

  const updateStatus = async (newStatus: string) => {
    if (!submission) return;

    try {
      const response = await fetch(`/api/admin/submission/${submission.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ status: newStatus }),
      });

      if (!response.ok) throw new Error('Failed to update status');

      setSubmission({ ...submission, status: newStatus as any });
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Failed to update status');
    }
  };

  const confirmDelete = async () => {
    if (!submission) return;

    try {
      const response = await fetch(`/api/admin/submission/${submission.id}`, {
        method: 'DELETE',
        credentials: 'include',
      });

      if (!response.ok) throw new Error('Failed to delete submission');

      router.push('/admin/dashboard');
    } catch (error) {
      console.error('Error deleting submission:', error);
      setSuccessMessage('Failed to delete submission');
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontSize: '1.25rem', color: '#64748b' }}>Loading...</div>
      </div>
    );
  }

  if (!submission) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '16px' }}>
        <div style={{ fontSize: '1.25rem', color: '#64748b' }}>Submission not found</div>
        <Link href="/admin" style={{ color: '#1d97cb', textDecoration: 'none' }}>← Back to Dashboard</Link>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc', padding: '40px 20px' }}>
      <div className="container" style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <Link href="/admin/dashboard" style={{ color: '#1d97cb', textDecoration: 'none', fontSize: '0.875rem' }}>
            ← Back to Dashboard
          </Link>
          <button
            onClick={() => setShowDeleteDialog(true)}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              backgroundColor: '#ef4444',
              color: 'white',
              border: 'none',
              cursor: 'pointer',
              fontSize: '0.875rem',
              fontWeight: '500',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              <line x1="10" y1="11" x2="10" y2="17"></line>
              <line x1="14" y1="11" x2="14" y2="17"></line>
            </svg>
            Delete Submission
          </button>
        </div>

        <div style={{ backgroundColor: 'white', padding: '32px', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
          <div style={{ marginBottom: '32px' }}>
            <h1 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '8px' }}>
              {submission.first_name} {submission.last_name}
            </h1>
            <div style={{ fontSize: '0.875rem', color: '#64748b' }}>
              Submitted on {formatDate(submission.created_at)}
            </div>
          </div>

          {/* Status and Urgency */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '32px' }}>
            <div>
              <label style={{ fontSize: '0.875rem', fontWeight: '600', display: 'block', marginBottom: '8px' }}>
                Status
              </label>
              <select
                value={submission.status}
                onChange={(e) => updateStatus(e.target.value)}
                style={{
                  padding: '8px 12px',
                  borderRadius: '8px',
                  border: '1px solid #e2e8f0',
                  fontSize: '0.875rem',
                  cursor: 'pointer'
                }}
              >
                <option value="pending">Pending</option>
                <option value="reviewing">Reviewing</option>
                <option value="contacted">Contacted</option>
                <option value="completed">Completed</option>
                <option value="archived">Archived</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: '0.875rem', fontWeight: '600', display: 'block', marginBottom: '8px' }}>
                Urgency
              </label>
              <div style={{
                padding: '8px 16px',
                borderRadius: '8px',
                fontSize: '0.875rem',
                fontWeight: '600',
                backgroundColor: submission.urgency === 'emergency' ? '#fee2e2' : submission.urgency === 'urgent' ? '#ffedd5' : '#dcfce7',
                color: submission.urgency === 'emergency' ? '#dc2626' : submission.urgency === 'urgent' ? '#ea580c' : '#16a34a',
                textTransform: 'uppercase',
                display: 'inline-block'
              }}>
                {submission.urgency}
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div style={{ marginBottom: '32px' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '16px' }}>Contact Information</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <div style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                  Email
                </div>
                <a href={`mailto:${submission.email}`} style={{ color: '#1d97cb', textDecoration: 'none' }}>
                  {submission.email}
                </a>
              </div>
              <div>
                <div style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                  Phone
                </div>
                <a href={`tel:${submission.phone}`} style={{ color: '#1d97cb', textDecoration: 'none' }}>
                  {submission.phone}
                </a>
              </div>
              <div>
                <div style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '4px' }}>Preferred Contact</div>
                <div style={{ textTransform: 'capitalize' }}>{submission.preferred_contact}</div>
              </div>
            </div>
          </div>

          {/* Case Details */}
          <div style={{ marginBottom: '32px' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '16px' }}>Case Details</h2>
            <div style={{ marginBottom: '16px' }}>
              <div style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '4px' }}>Case Type</div>
              <div style={{ textTransform: 'capitalize' }}>{submission.case_type}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '4px' }}>Description</div>
              <div style={{ 
                padding: '16px', 
                backgroundColor: '#f8fafc', 
                borderRadius: '8px', 
                lineHeight: '1.6',
                whiteSpace: 'pre-wrap'
              }}>
                {submission.description}
              </div>
            </div>
          </div>

          {/* Documents */}
          {submission.documents && submission.documents.length > 0 && (
            <div style={{ marginBottom: '32px' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"></path>
                </svg>
                Documents ({submission.documents.length})
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {submission.documents.map((doc) => (
                  <div
                    key={doc.id}
                    style={{
                      padding: '16px',
                      backgroundColor: '#f8fafc',
                      borderRadius: '8px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: '500', marginBottom: '4px' }}>{doc.original_filename}</div>
                      <div style={{ fontSize: '0.875rem', color: '#64748b' }}>
                        {(doc.file_size / 1024).toFixed(1)} KB • {doc.mime_type}
                      </div>
                    </div>
                    <a
                      href={`/api/admin/document/${doc.id}/download`}
                      download={doc.original_filename}
                      style={{
                        padding: '8px 16px',
                        borderRadius: '8px',
                        backgroundColor: '#1d97cb',
                        color: 'white',
                        textDecoration: 'none',
                        fontSize: '0.875rem',
                        fontWeight: '500'
                      }}
                    >
                      Download
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Admin Notes */}
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '16px' }}>Admin Notes</h2>
            <textarea
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              placeholder="Add internal notes about this case..."
              style={{
                width: '100%',
                minHeight: '150px',
                padding: '12px',
                borderRadius: '8px',
                border: '1px solid #e2e8f0',
                fontSize: '0.875rem',
                fontFamily: 'inherit',
                resize: 'vertical'
              }}
            />
            <button
              onClick={saveNotes}
              disabled={saving}
              style={{
                marginTop: '12px',
                padding: '10px 20px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: '#1d97cb',
                color: 'white',
                fontSize: '0.875rem',
                fontWeight: '500',
                cursor: saving ? 'not-allowed' : 'pointer',
                opacity: saving ? 0.6 : 1
              }}
            >
              {saving ? 'Saving...' : 'Save Notes'}
            </button>
          </div>
        </div>
      </div>

      <Dialog
        isOpen={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={confirmDelete}
        title="Delete Submission"
        message={`Are you sure you want to delete this submission from ${submission.first_name} ${submission.last_name}? This action cannot be undone.`}
        type="confirm"
        confirmText="Delete"
        cancelText="Cancel"
      />

      <Dialog
        isOpen={!!successMessage}
        onClose={() => setSuccessMessage(null)}
        title={successMessage?.includes('Failed') ? 'Error' : 'Success'}
        message={successMessage || ''}
        type="alert"
        confirmText="OK"
      />
    </div>
  );
}
