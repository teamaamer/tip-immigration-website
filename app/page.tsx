'use client';

import Link from 'next/link';
import { useEffect } from 'react';

function animateCounter(element: Element) {
  const numberElement = element.querySelector('.stat-number');
  if (!numberElement) return;
  
  const text = numberElement.textContent || '';
  const hasPlus = text.includes('+');
  const hasDollar = text.includes('$');
  const hasPercent = text.includes('%');
  const numberMatch = text.match(/[\d,\.]+/);
  
  if (!numberMatch) return;
  
  const targetNumber = parseFloat(numberMatch[0].replace(/,/g, ''));
  const duration = 2000;
  const steps = 60;
  const increment = targetNumber / steps;
  let current = 0;
  let step = 0;
  
  const timer = setInterval(() => {
    current += increment;
    step++;
    
    if (step >= steps) {
      current = targetNumber;
      clearInterval(timer);
    }
    
    let displayValue: string;
    if (targetNumber >= 1000) {
      displayValue = current.toFixed(0);
    } else if (targetNumber >= 100) {
      displayValue = current.toFixed(0);
    } else {
      displayValue = current.toFixed(1);
    }
    
    if (hasDollar && targetNumber >= 1000000) {
      displayValue = (current / 1000000).toFixed(1) + 'M';
    } else if (targetNumber >= 1000) {
      displayValue = displayValue.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }
    
    let finalText = displayValue;
    if (hasDollar) finalText = '$' + finalText;
    if (hasPlus) finalText += '+';
    if (hasPercent) finalText += '%';
    
    numberElement.textContent = finalText;
  }, duration / steps);
}

export default function Home() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in');
          
          if (entry.target.classList.contains('stat-item')) {
            animateCounter(entry.target);
          }
          
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.service-card, .stat-item, .process-step, .testimonial-card');
    animatedElements.forEach((el, index) => {
      el.classList.add('stagger-' + ((index % 4) + 1));
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-background"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Trusted Immigration Legal Support for Those Who Need It Most</h1>
            <p className="hero-subtitle">We provide compassionate, professional immigration legal services to individuals and families navigating complex immigration challenges.</p>
            <div className="hero-cta">
              <Link href="/get-help" className="btn btn-primary btn-large">Get Legal Help</Link>
              <Link href="/partner" className="btn btn-secondary btn-large">Partner With Us</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mission">
        <div className="container">
          <div className="section-header">
            <h2>Our Mission</h2>
            <p>We exist to provide accessible, high-quality immigration legal support to those who need it most, guided by our commitment to change, innovation, connection, and nurturing long-term impact.</p>
          </div>
        </div>
      </section>

      <section className="services-overview">
        <div className="container">
          <div className="section-header centered">
            <h2>What We Do</h2>
            <p>Comprehensive immigration legal services delivered with expertise and compassion</p>
          </div>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </div>
              <h3>Asylum Applications</h3>
              <p>Expert guidance through the asylum process, ensuring your case is presented with clarity and strength.</p>
              <Link href="/services#asylum" className="service-link">Learn More →</Link>
            </div>
            <div className="service-card">
              <div className="service-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                  <polyline points="9 22 9 12 15 12 15 22"></polyline>
                </svg>
              </div>
              <h3>Family Immigration</h3>
              <p>Reuniting families through skilled navigation of family-based immigration pathways.</p>
              <Link href="/services#family" className="service-link">Learn More →</Link>
            </div>
            <div className="service-card">
              <div className="service-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
              </div>
              <h3>Deportation Defense</h3>
              <p>Strong legal representation to protect your rights and keep families together.</p>
              <Link href="/services#deportation" className="service-link">Learn More →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="impact-numbers">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">15,000+</div>
              <div className="stat-label">Cases Handled</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">45+</div>
              <div className="stat-label">Countries Served</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">92%</div>
              <div className="stat-label">Success Rate</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">20+</div>
              <div className="stat-label">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      <section className="how-we-help">
        <div className="container">
          <div className="section-header centered">
            <h2>How We Help</h2>
            <p>A clear, structured process designed to support you every step of the way</p>
          </div>
          <div className="process-steps">
            <div className="process-step">
              <div className="step-number">01</div>
              <h3>Initial Consultation</h3>
              <p>We listen to your situation and assess your case with care and expertise.</p>
            </div>
            <div className="process-step">
              <div className="step-number">02</div>
              <h3>Case Preparation</h3>
              <p>Our legal team prepares comprehensive documentation and strategy.</p>
            </div>
            <div className="process-step">
              <div className="step-number">03</div>
              <h3>Legal Representation</h3>
              <p>We represent you through all proceedings with professionalism and dedication.</p>
            </div>
            <div className="process-step">
              <div className="step-number">04</div>
              <h3>Ongoing Support</h3>
              <p>We stay with you beyond the case, ensuring long-term success.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="testimonials">
        <div className="container">
          <div className="section-header centered">
            <h2>Stories of Hope</h2>
            <p>Real experiences from those we&apos;ve had the privilege to serve</p>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>&quot;TIP provided the legal support and compassion my family needed during the most difficult time of our lives. They reunited us.&quot;</p>
              </div>
              <div className="testimonial-author">
                <div className="author-name">Maria S.</div>
                <div className="author-location">Family Immigration Client</div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>&quot;Professional, knowledgeable, and genuinely caring. They fought for my asylum case with dedication and expertise.&quot;</p>
              </div>
              <div className="testimonial-author">
                <div className="author-name">Ahmed K.</div>
                <div className="author-location">Asylum Client</div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>&quot;The team at TIP gave us hope when we had none. Their expertise and commitment made all the difference.&quot;</p>
              </div>
              <div className="testimonial-author">
                <div className="author-name">Chen L.</div>
                <div className="author-location">Deportation Defense Client</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Get Started?</h2>
            <p>Our experienced legal team is here to help you navigate your immigration journey with confidence and care.</p>
            <div className="cta-buttons">
              <Link href="/get-help" className="btn btn-primary btn-large">Request Legal Support</Link>
              <Link href="/contact" className="btn btn-secondary btn-large">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
