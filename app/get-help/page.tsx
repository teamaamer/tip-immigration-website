'use client';

import { useState } from 'react';
import Link from 'next/link';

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Legal help request submitted:', formData);
    alert('Thank you for your request. Our legal team will review your case and contact you within 24-48 hours.');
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
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFormData({
        ...formData,
        documents: Array.from(e.target.files)
      });
    }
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
                <div className="file-upload">
                  <input
                    type="file"
                    id="documents"
                    name="documents"
                    onChange={handleFileChange}
                    multiple
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                  />
                  <label htmlFor="documents" style={{ cursor: 'pointer', display: 'block' }}>
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ margin: '0 auto 16px', display: 'block' }}>
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="17 8 12 3 7 8"></polyline>
                      <line x1="12" y1="3" x2="12" y2="15"></line>
                    </svg>
                    <p style={{ margin: 0, color: 'var(--text-light)' }}>
                      {formData.documents && formData.documents.length > 0
                        ? `${formData.documents.length} file(s) selected`
                        : 'Click to upload or drag and drop'}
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

              <button type="submit" className="btn btn-primary btn-large">Submit Request</button>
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
