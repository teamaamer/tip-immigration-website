export default function Services() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Our Services</h1>
          <p>Comprehensive immigration legal services tailored to your unique needs</p>
        </div>
      </section>

      <section className="services-detail">
        <div className="container">
          <div className="service-detail-item" id="asylum">
            <div className="service-detail-content">
              <div className="service-detail-icon">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </div>
              <h2>Asylum Applications</h2>
              <p>We provide expert guidance through every step of the asylum process. Our experienced legal team helps you prepare a strong case, gather necessary documentation, and present your story with clarity and compelling evidence.</p>
              <ul className="service-features">
                <li>Initial asylum eligibility assessment</li>
                <li>Comprehensive case preparation and documentation</li>
                <li>Interview preparation and coaching</li>
                <li>Representation in asylum hearings</li>
                <li>Appeals and follow-up support</li>
              </ul>
            </div>
          </div>

          <div className="service-detail-item" id="family">
            <div className="service-detail-content">
              <div className="service-detail-icon">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                  <polyline points="9 22 9 12 15 12 15 22"></polyline>
                </svg>
              </div>
              <h2>Family Immigration</h2>
              <p>Reuniting families is at the heart of what we do. We navigate the complex family-based immigration pathways to help you bring your loved ones together.</p>
              <ul className="service-features">
                <li>Family petition preparation and filing</li>
                <li>Spouse and fiancé visa applications</li>
                <li>Parent and child reunification</li>
                <li>Green card applications for family members</li>
                <li>Adjustment of status assistance</li>
              </ul>
            </div>
          </div>

          <div className="service-detail-item" id="deportation">
            <div className="service-detail-content">
              <div className="service-detail-icon">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
              </div>
              <h2>Deportation Defense</h2>
              <p>If you or a loved one is facing deportation, our legal team provides strong, dedicated representation to protect your rights and keep families together.</p>
              <ul className="service-features">
                <li>Removal defense representation</li>
                <li>Bond hearings and release assistance</li>
                <li>Cancellation of removal applications</li>
                <li>Appeals to the Board of Immigration Appeals</li>
                <li>Emergency stays of removal</li>
              </ul>
            </div>
          </div>

          <div className="service-detail-item">
            <div className="service-detail-content">
              <div className="service-detail-icon">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                </svg>
              </div>
              <h2>Work Visas & Employment-Based Immigration</h2>
              <p>We assist individuals and employers with employment-based immigration matters, from temporary work visas to permanent residency.</p>
              <ul className="service-features">
                <li>H-1B and other temporary work visas</li>
                <li>Employment-based green cards</li>
                <li>Labor certification (PERM) process</li>
                <li>National Interest Waiver applications</li>
                <li>Employer compliance and I-9 audits</li>
              </ul>
            </div>
          </div>

          <div className="service-detail-item">
            <div className="service-detail-content">
              <div className="service-detail-icon">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="16" y1="13" x2="8" y2="13"></line>
                  <line x1="16" y1="17" x2="8" y2="17"></line>
                  <polyline points="10 9 9 9 8 9"></polyline>
                </svg>
              </div>
              <h2>Citizenship & Naturalization</h2>
              <p>We guide you through the process of becoming a U.S. citizen, from eligibility assessment to the naturalization ceremony.</p>
              <ul className="service-features">
                <li>Citizenship eligibility evaluation</li>
                <li>N-400 application preparation and filing</li>
                <li>Interview preparation and coaching</li>
                <li>Naturalization ceremony attendance</li>
                <li>Certificate of Citizenship applications</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Need Legal Assistance?</h2>
            <p>Our experienced team is ready to help you with your immigration case.</p>
            <div className="cta-buttons">
              <a href="/get-help" className="btn btn-primary btn-large">Request Consultation</a>
              <a href="/contact" className="btn btn-secondary btn-large">Contact Us</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
