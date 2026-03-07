'use client';

import { useState } from 'react';
import Link from 'next/link';
import Dialog from '../components/Dialog';

export default function GetHelp() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    caseType: '',
    urgency: '',
    description: '',
    preferredContact: '',
    documents: null as File[] | null
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [filePreviews, setFilePreviews] = useState<Array<{file: File, preview: string}>>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append('firstName', formData.firstName);
      formDataToSend.append('lastName', formData.lastName);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('phone', formData.phone);
      formDataToSend.append('caseType', formData.caseType);
      formDataToSend.append('urgency', formData.urgency);
      formDataToSend.append('description', formData.description);
      formDataToSend.append('preferredContact', formData.preferredContact);

      // Append files if any
      if (formData.documents && formData.documents.length > 0) {
        formData.documents.forEach((file) => {
          formDataToSend.append('documents', file);
        });
      }

      const response = await fetch('/api/submit-help-request', {
        method: 'POST',
        body: formDataToSend,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to submit request');
      }

      // Show success dialog
      setShowSuccessDialog(true);
      
      // Revoke all object URLs
      filePreviews.forEach(preview => {
        if (preview.preview.startsWith('blob:')) {
          URL.revokeObjectURL(preview.preview);
        }
      });

      // Reset form
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        caseType: '',
        urgency: '',
        description: '',
        preferredContact: '',
        documents: null
      });

      setFilePreviews([]);

      // Reset file input
      const fileInput = document.getElementById('documents') as HTMLInputElement;
      if (fileInput) fileInput.value = '';

    } catch (error) {
      console.error('Submission error:', error);
      setSubmitError(error instanceof Error ? error.message : 'Failed to submit request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      const previews: Array<{file: File, preview: string}> = [];

      for (const file of files) {
        if (file.type.startsWith('image/')) {
          // For images, create object URL
          previews.push({
            file,
            preview: URL.createObjectURL(file)
          });
        } else if (file.type === 'application/pdf') {
          // For PDFs, use a PDF icon placeholder
          previews.push({
            file,
            preview: 'pdf'
          });
        } else {
          // For other documents, use a document icon
          previews.push({
            file,
            preview: 'document'
          });
        }
      }

      setFilePreviews(prev => [...prev, ...previews]);
      setFormData({
        ...formData,
        documents: [...(formData.documents || []), ...files]
      });
    }
  };

  const removeFile = (index: number) => {
    const newPreviews = filePreviews.filter((_, i) => i !== index);
    const newDocuments = formData.documents?.filter((_, i) => i !== index) || null;
    
    // Revoke object URL to prevent memory leaks
    if (filePreviews[index].preview.startsWith('blob:')) {
      URL.revokeObjectURL(filePreviews[index].preview);
    }
    
    setFilePreviews(newPreviews);
    setFormData({
      ...formData,
      documents: newDocuments && newDocuments.length > 0 ? newDocuments : null
    });
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const droppedFiles = Array.from(e.dataTransfer.files);
    
    // Filter for allowed file types
    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'image/jpeg',
      'image/jpg',
      'image/png'
    ];

    const validFiles = droppedFiles.filter(file => allowedTypes.includes(file.type));
    
    if (validFiles.length === 0) {
      alert('Please drop only PDF, DOC, DOCX, JPG, or PNG files.');
      return;
    }

    const previews: Array<{file: File, preview: string}> = [];

    for (const file of validFiles) {
      if (file.type.startsWith('image/')) {
        previews.push({
          file,
          preview: URL.createObjectURL(file)
        });
      } else if (file.type === 'application/pdf') {
        previews.push({
          file,
          preview: 'pdf'
        });
      } else {
        previews.push({
          file,
          preview: 'document'
        });
      }
    }

    setFilePreviews(prev => [...prev, ...previews]);
    setFormData({
      ...formData,
      documents: [...(formData.documents || []), ...validFiles]
    });
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Get Legal Help</h1>
          <p>Request a consultation with our experienced immigration legal team</p>
        </div>
      </section>

      <section className="get-help-intro">
        <div className="container">
          <div className="intro-content">
            <h2>How We Can Help</h2>
            <p>Our experienced legal team is dedicated to providing compassionate, professional immigration legal services. Whether you need help with asylum applications, family immigration, deportation defense, or other immigration matters, we&apos;re here to support you.</p>
            
            <div className="help-features">
              <div className="help-feature">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
                <div>
                  <h3>Free Initial Consultation</h3>
                  <p>We offer a free initial consultation to assess your case and discuss your options.</p>
                </div>
              </div>
              <div className="help-feature">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
                <div>
                  <h3>Confidential & Secure</h3>
                  <p>All information you share with us is kept strictly confidential and secure.</p>
                </div>
              </div>
              <div className="help-feature">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
                <div>
                  <h3>Quick Response</h3>
                  <p>We respond to all requests within 24-48 hours and prioritize urgent cases.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="help-form-section">
        <div className="container">
          <div className="form-container">
            <h2>Request Legal Assistance</h2>
            <p>Fill out the form below and our team will contact you to schedule a consultation.</p>
            
            <form className="help-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="firstName">First Name *</label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="lastName">Last Name *</label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="caseType">Type of Legal Assistance Needed *</label>
                  <select
                    id="caseType"
                    name="caseType"
                    value={formData.caseType}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select case type</option>
                    <option value="asylum">Asylum Application</option>
                    <option value="family">Family Immigration</option>
                    <option value="deportation">Deportation Defense</option>
                    <option value="work-visa">Work Visa / Employment</option>
                    <option value="citizenship">Citizenship / Naturalization</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="urgency">Urgency Level *</label>
                  <select
                    id="urgency"
                    name="urgency"
                    value={formData.urgency}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select urgency</option>
                    <option value="emergency">Emergency (Immediate attention needed)</option>
                    <option value="urgent">Urgent (Within 1 week)</option>
                    <option value="normal">Normal (Within 2-4 weeks)</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="preferredContact">Preferred Contact Method *</label>
                <select
                  id="preferredContact"
                  name="preferredContact"
                  value={formData.preferredContact}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select contact method</option>
                  <option value="email">Email</option>
                  <option value="phone">Phone Call</option>
                  <option value="either">Either Email or Phone</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="description">Brief Description of Your Situation *</label>
                <textarea
                  id="description"
                  name="description"
                  rows={6}
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Please provide a brief overview of your immigration situation and what kind of help you need..."
                  required
                ></textarea>
              </div>

              <div className="form-group">
                <label htmlFor="documents">Upload Supporting Documents (Optional)</label>
                
                {/* File previews */}
                {filePreviews.length > 0 && (
                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', 
                    gap: '16px', 
                    marginBottom: '16px' 
                  }}>
                    {filePreviews.map((item, index) => (
                      <div 
                        key={index}
                        style={{
                          position: 'relative',
                          border: '2px solid #e2e8f0',
                          borderRadius: '8px',
                          padding: '8px',
                          backgroundColor: '#f8fafc'
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => removeFile(index)}
                          style={{
                            position: 'absolute',
                            top: '-8px',
                            right: '-8px',
                            width: '24px',
                            height: '24px',
                            borderRadius: '50%',
                            backgroundColor: '#ef4444',
                            color: 'white',
                            border: 'none',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '14px',
                            fontWeight: 'bold',
                            zIndex: 10
                          }}
                        >
                          ×
                        </button>
                        
                        {item.preview === 'pdf' ? (
                          <div style={{ 
                            width: '100%', 
                            height: '120px', 
                            display: 'flex', 
                            flexDirection: 'column',
                            alignItems: 'center', 
                            justifyContent: 'center',
                            backgroundColor: '#dc2626',
                            borderRadius: '4px',
                            color: 'white'
                          }}>
                            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                              <polyline points="14 2 14 8 20 8"></polyline>
                            </svg>
                            <span style={{ fontSize: '12px', marginTop: '8px', fontWeight: '600' }}>PDF</span>
                          </div>
                        ) : item.preview === 'document' ? (
                          <div style={{ 
                            width: '100%', 
                            height: '120px', 
                            display: 'flex', 
                            flexDirection: 'column',
                            alignItems: 'center', 
                            justifyContent: 'center',
                            backgroundColor: '#3b82f6',
                            borderRadius: '4px',
                            color: 'white'
                          }}>
                            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                              <polyline points="14 2 14 8 20 8"></polyline>
                              <line x1="16" y1="13" x2="8" y2="13"></line>
                              <line x1="16" y1="17" x2="8" y2="17"></line>
                              <polyline points="10 9 9 9 8 9"></polyline>
                            </svg>
                            <span style={{ fontSize: '12px', marginTop: '8px', fontWeight: '600' }}>DOC</span>
                          </div>
                        ) : (
                          <img 
                            src={item.preview} 
                            alt={item.file.name}
                            style={{ 
                              width: '100%', 
                              height: '120px', 
                              objectFit: 'cover', 
                              borderRadius: '4px' 
                            }}
                          />
                        )}
                        
                        <p style={{ 
                          fontSize: '11px', 
                          marginTop: '8px', 
                          marginBottom: 0,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                          color: '#64748b'
                        }}>
                          {item.file.name}
                        </p>
                        <p style={{ 
                          fontSize: '10px', 
                          marginTop: '4px',
                          marginBottom: 0,
                          color: '#94a3b8'
                        }}>
                          {(item.file.size / 1024).toFixed(1)} KB
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                <div 
                  className="file-upload"
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                >
                  <input
                    type="file"
                    id="documents"
                    name="documents"
                    onChange={handleFileChange}
                    multiple
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                    style={{ display: 'none' }}
                  />
                  <label 
                    htmlFor="documents" 
                    style={{ 
                      cursor: 'pointer', 
                      display: 'block', 
                      textAlign: 'center', 
                      padding: '32px', 
                      border: isDragging ? '2px dashed #1d97cb' : '2px dashed #cbd5e1', 
                      borderRadius: '8px',
                      backgroundColor: isDragging ? '#f0f9ff' : 'transparent',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <svg 
                      width="48" 
                      height="48" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      style={{ 
                        margin: '0 auto 16px', 
                        display: 'block', 
                        color: isDragging ? '#1d97cb' : '#64748b',
                        transition: 'color 0.2s ease'
                      }}
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="17 8 12 3 7 8"></polyline>
                      <line x1="12" y1="3" x2="12" y2="15"></line>
                    </svg>
                    <p style={{ 
                      margin: 0, 
                      color: isDragging ? '#1d97cb' : 'var(--text-light)', 
                      fontWeight: '500',
                      transition: 'color 0.2s ease'
                    }}>
                      {isDragging ? 'Drop files here' : 'Click to upload or drag and drop'}
                    </p>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-light)', marginTop: '8px' }}>
                      PDF, DOC, DOCX, JPG, PNG (Max 10MB per file)
                    </p>
                  </label>
                </div>
              </div>

              <div className="form-notice">
                <p><strong>Note:</strong> This form is for requesting legal assistance. All information provided is confidential. By submitting this form, you agree to our privacy policy and understand that this does not establish an attorney-client relationship until formally agreed upon.</p>
              </div>

              {submitError && (
                <div style={{ 
                  padding: '16px', 
                  backgroundColor: '#fee', 
                  border: '1px solid #fcc', 
                  borderRadius: '8px', 
                  marginBottom: '16px',
                  color: '#c33'
                }}>
                  <strong>Error:</strong> {submitError}
                </div>
              )}

              <button 
                type="submit" 
                className="btn btn-primary btn-large"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Request'}
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="emergency-help">
        <div className="container">
          <div className="emergency-content">
            <h2>Need Immediate Assistance?</h2>
            <p>If you are facing an immigration emergency, such as detention or an imminent deportation, please call our emergency hotline:</p>
            <a href="tel:+15551234567" className="emergency-phone">+1 (555) 123-4567</a>
            <p className="emergency-note">Available 24/7 for emergencies</p>
          </div>
        </div>
      </section>

      <Dialog
        isOpen={showSuccessDialog}
        onClose={() => setShowSuccessDialog(false)}
        title="Request Submitted Successfully"
        message="Thank you for your request. Our legal team will review your case and contact you within 24-48 hours."
        type="alert"
        confirmText="OK"
      />

      <section className="additional-resources">
        <div className="container">
          <h2>Additional Resources</h2>
          <div className="resource-links">
            <Link href="/services" className="resource-link-card">
              <h3>Our Services</h3>
              <p>Learn more about the immigration legal services we provide</p>
            </Link>
            <Link href="/resources" className="resource-link-card">
              <h3>Resources & FAQs</h3>
              <p>Find answers to common questions and helpful guides</p>
            </Link>
            <Link href="/contact" className="resource-link-card">
              <h3>Contact Us</h3>
              <p>Get in touch with our team for general inquiries</p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
