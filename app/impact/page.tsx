'use client';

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

export default function Impact() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (entry.target.classList.contains('stat-item')) {
            animateCounter(entry.target);
          }
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const statItems = document.querySelectorAll('.stat-item');
    statItems.forEach(el => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Our Impact</h1>
          <p>Transforming lives through expert legal support and compassionate service</p>
        </div>
      </section>

      <section className="impact-numbers">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">15,000+</div>
              <div className="stat-label">Cases Successfully Handled</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">45+</div>
              <div className="stat-label">Countries Represented</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">92%</div>
              <div className="stat-label">Case Success Rate</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">20+</div>
              <div className="stat-label">Years of Service</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">8,500+</div>
              <div className="stat-label">Families Reunited</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">3,200+</div>
              <div className="stat-label">Asylum Cases Won</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">150+</div>
              <div className="stat-label">Pro Bono Attorneys</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">$2.5M</div>
              <div className="stat-label">In Pro Bono Services Annually</div>
            </div>
          </div>
        </div>
      </section>

      <section className="impact-stories">
        <div className="container">
          <div className="section-header centered">
            <h2>Stories of Change</h2>
            <p>Real impact in the lives of individuals and families</p>
          </div>
          
          <div className="impact-story-grid">
            <div className="impact-story">
              <h3>Family Reunification Success</h3>
              <p>In 2025, we successfully reunited over 500 families separated by immigration challenges. Each case represents years of separation ended, children reunited with parents, and families able to build their futures together.</p>
            </div>
            <div className="impact-story">
              <h3>Asylum Protection</h3>
              <p>We provided legal representation for 1,200+ asylum seekers fleeing persecution, achieving a 94% success rate in securing protection for those facing danger in their home countries.</p>
            </div>
            <div className="impact-story">
              <h3>Deportation Defense</h3>
              <p>Our deportation defense team prevented the removal of 800+ individuals, keeping families together and protecting community members who have built their lives in the United States.</p>
            </div>
            <div className="impact-story">
              <h3>Community Education</h3>
              <p>Through workshops and outreach programs, we educated over 5,000 community members about their rights, immigration processes, and available resources.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="testimonials">
        <div className="container">
          <div className="section-header centered">
            <h2>Client Testimonials</h2>
            <p>Hear from those whose lives we&apos;ve had the privilege to impact</p>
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

      <section className="annual-report">
        <div className="container">
          <div className="section-header centered">
            <h2>Annual Reports</h2>
            <p>Transparency in our operations and impact</p>
          </div>
          <div className="report-grid">
            <div className="report-card">
              <h3>2025 Annual Report</h3>
              <p>Our comprehensive overview of services, outcomes, and financial accountability for 2025.</p>
              <a href="#" className="btn btn-primary">Download Report</a>
            </div>
            <div className="report-card">
              <h3>2024 Annual Report</h3>
              <p>Review our impact and achievements from the previous year.</p>
              <a href="#" className="btn btn-secondary">Download Report</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
