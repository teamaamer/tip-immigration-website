'use client';

import { useState } from 'react';

export default function Partner() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    organization: '',
    partnershipType: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Partnership request submitted:', formData);
    alert('Thank you for your interest in partnering with us. We will review your request and get back to you soon!');
    setFormData({
      name: '',
      email: '',
      phone: '',
      organization: '',
      partnershipType: '',
      message: ''
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Partner With Us</h1>
          <p>Join us in making a difference in the lives of immigrants and their families</p>
        </div>
      </section>

      <section className="partnership-intro">
        <div className="container">
          <div className="section-header centered">
            <h2>Ways to Get Involved</h2>
            <p>There are many ways you can support our mission and make an impact</p>
          </div>
          
          <div className="partnership-options">
            <div className="partnership-card" id="volunteer">
              <div className="partnership-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </div>
              <h3>Volunteer</h3>
              <p>Join our team of dedicated volunteers who provide support services, translation, community outreach, and administrative assistance. No legal background required—we welcome all skills and talents.</p>
              <ul>
                <li>Client intake and support</li>
                <li>Translation and interpretation</li>
                <li>Community education and outreach</li>
                <li>Administrative and office support</li>
                <li>Event planning and coordination</li>
              </ul>
            </div>

            <div className="partnership-card" id="donate">
              <div className="partnership-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="1" x2="12" y2="23"></line>
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                </svg>
              </div>
              <h3>Donate</h3>
              <p>Your financial support helps us provide free and low-cost legal services to those who need it most. Every donation directly impacts our ability to serve our community.</p>
              <ul>
                <li>One-time donations</li>
                <li>Monthly recurring support</li>
                <li>Corporate matching programs</li>
                <li>Planned giving and legacy gifts</li>
                <li>In-kind donations of goods and services</li>
              </ul>
              <a href="#donate-form" className="btn btn-primary">Make a Donation</a>
            </div>

            <div className="partnership-card">
              <div className="partnership-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </div>
              <h3>Pro Bono Legal Support</h3>
              <p>Licensed attorneys can contribute their expertise by taking on pro bono cases or providing consultation and mentorship to our legal team.</p>
              <ul>
                <li>Direct case representation</li>
                <li>Legal consultation and advice</li>
                <li>Training and mentorship</li>
                <li>Legal research and writing</li>
                <li>Appellate support</li>
              </ul>
            </div>

            <div className="partnership-card">
              <div className="partnership-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                </svg>
              </div>
              <h3>Corporate Partnership</h3>
              <p>Partner with us through corporate sponsorships, employee volunteer programs, or workplace giving campaigns to make a collective impact.</p>
              <ul>
                <li>Corporate sponsorships</li>
                <li>Employee volunteer programs</li>
                <li>Workplace giving campaigns</li>
                <li>Skills-based volunteering</li>
                <li>Event sponsorship</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="partnership-form-section" id="donate-form">
        <div className="container">
          <div className="form-container">
            <h2>Get Involved Today</h2>
            <p>Fill out the form below to learn more about partnership opportunities or to get started.</p>
            
            <form className="partnership-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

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
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="organization">Organization (if applicable)</label>
                <input
                  type="text"
                  id="organization"
                  name="organization"
                  value={formData.organization}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="partnershipType">I&apos;m interested in: *</label>
                <select
                  id="partnershipType"
                  name="partnershipType"
                  value={formData.partnershipType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select an option</option>
                  <option value="volunteer">Volunteering</option>
                  <option value="donate">Making a Donation</option>
                  <option value="pro-bono">Pro Bono Legal Support</option>
                  <option value="corporate">Corporate Partnership</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Tell us more about your interest *</label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Please share any specific skills, interests, or questions you have..."
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary btn-large">Submit</button>
            </form>
          </div>
        </div>
      </section>

      <section className="impact-section">
        <div className="container">
          <div className="section-header centered">
            <h2>Your Impact</h2>
            <p>See how your support makes a real difference</p>
          </div>
          
          <div className="impact-stats">
            <div className="impact-stat">
              <div className="stat-number">$100</div>
              <p>Provides initial consultation for one family</p>
            </div>
            <div className="impact-stat">
              <div className="stat-number">$500</div>
              <p>Covers document preparation for an asylum application</p>
            </div>
            <div className="impact-stat">
              <div className="stat-number">$1,000</div>
              <p>Funds full legal representation for a deportation defense case</p>
            </div>
            <div className="impact-stat">
              <div className="stat-number">$5,000</div>
              <p>Supports comprehensive services for 5 families</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
