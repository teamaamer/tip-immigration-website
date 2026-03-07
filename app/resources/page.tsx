import Link from 'next/link';

export default function Resources() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Resources</h1>
          <p>Educational materials and tools to help you understand immigration law</p>
        </div>
      </section>

      <section className="resources-page">
        <div className="container">
          <div className="section-header centered">
            <h2>Legal Guides & Information</h2>
            <p>Accessible resources to help you navigate immigration processes</p>
          </div>
          <div className="resources-grid">
            <div className="resource-card">
              <div className="resource-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                </svg>
              </div>
              <h3>Asylum Application Guide</h3>
              <p>Comprehensive guide to understanding and preparing an asylum application.</p>
              <Link href="#" className="link-arrow">Download PDF →</Link>
            </div>

            <div className="resource-card">
              <div className="resource-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                </svg>
              </div>
              <h3>Family Immigration Handbook</h3>
              <p>Step-by-step information on family-based immigration petitions.</p>
              <Link href="#" className="link-arrow">Download PDF →</Link>
            </div>

            <div className="resource-card">
              <div className="resource-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                </svg>
              </div>
              <h3>Know Your Rights</h3>
              <p>Essential information about your rights during immigration proceedings.</p>
              <Link href="#" className="link-arrow">Download PDF →</Link>
            </div>

            <div className="resource-card">
              <div className="resource-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                </svg>
              </div>
              <h3>Deportation Defense Overview</h3>
              <p>What to do if you receive a notice to appear or are in removal proceedings.</p>
              <Link href="#" className="link-arrow">Download PDF →</Link>
            </div>

            <div className="resource-card">
              <div className="resource-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                </svg>
              </div>
              <h3>Citizenship Test Preparation</h3>
              <p>Study materials and practice questions for the naturalization exam.</p>
              <Link href="#" className="link-arrow">Download PDF →</Link>
            </div>

            <div className="resource-card">
              <div className="resource-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                </svg>
              </div>
              <h3>Document Checklist</h3>
              <p>Comprehensive checklist of documents needed for various immigration applications.</p>
              <Link href="#" className="link-arrow">Download PDF →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="faq-section">
        <div className="container">
          <div className="section-header centered">
            <h2>Frequently Asked Questions</h2>
            <p>Answers to common questions about immigration legal services</p>
          </div>
          
          <div className="faq-grid">
            <div className="faq-item">
              <h3>How do I know if I qualify for asylum?</h3>
              <p>To qualify for asylum, you must demonstrate that you have suffered persecution or have a well-founded fear of persecution based on race, religion, nationality, membership in a particular social group, or political opinion. Our team can help assess your eligibility during a consultation.</p>
            </div>
            <div className="faq-item">
              <h3>What is the difference between asylum and refugee status?</h3>
              <p>The main difference is where you apply. Asylum is requested after arriving in the United States, while refugee status is applied for from outside the country. Both provide similar protections once granted.</p>
            </div>
            <div className="faq-item">
              <h3>How long does the immigration process take?</h3>
              <p>Processing times vary significantly depending on the type of case, current backlogs, and individual circumstances. We provide realistic timelines during consultations and keep you updated throughout your case.</p>
            </div>
            <div className="faq-item">
              <h3>Do I need a lawyer for my immigration case?</h3>
              <p>While not legally required, having experienced legal representation significantly increases your chances of success. Immigration law is complex, and professional guidance ensures your case is properly prepared and presented.</p>
            </div>
            <div className="faq-item">
              <h3>What if I cannot afford legal services?</h3>
              <p>As a nonprofit organization, we offer sliding scale fees based on income and provide pro bono services for those who qualify. Contact us to discuss your situation and available options.</p>
            </div>
            <div className="faq-item">
              <h3>Can you help if I&apos;m already in removal proceedings?</h3>
              <p>Yes, we provide deportation defense services and can represent you in removal proceedings. It&apos;s important to seek legal help as soon as possible if you receive a Notice to Appear.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="helpful-links">
        <div className="container">
          <div className="section-header centered">
            <h2>Helpful Links</h2>
            <p>External resources and government agencies</p>
          </div>
          
          <div className="links-grid">
            <div className="link-card">
              <h3>U.S. Citizenship and Immigration Services (USCIS)</h3>
              <p>Official government website for immigration services and benefits.</p>
              <a href="https://www.uscis.gov" target="_blank" rel="noopener noreferrer" className="external-link">Visit Website →</a>
            </div>
            <div className="link-card">
              <h3>Executive Office for Immigration Review (EOIR)</h3>
              <p>Information about immigration courts and proceedings.</p>
              <a href="https://www.justice.gov/eoir" target="_blank" rel="noopener noreferrer" className="external-link">Visit Website →</a>
            </div>
            <div className="link-card">
              <h3>Department of State - Bureau of Consular Affairs</h3>
              <p>Resources for visa applications and consular services.</p>
              <a href="https://travel.state.gov" target="_blank" rel="noopener noreferrer" className="external-link">Visit Website →</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
