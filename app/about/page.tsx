'use client';

import { useEffect } from 'react';

export default function About() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.value-card, .team-member, .transparency-card');
    animatedElements.forEach((el, index) => {
      el.classList.add('stagger-' + ((index % 4) + 1));
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>About Us</h1>
          <p>Building a more just and compassionate immigration system through expert legal support</p>
        </div>
      </section>

      <section className="our-story">
        <div className="container">
          <div className="content-grid">
            <div className="content-text">
              <h2>Our Story</h2>
              <p>Trusted Immigration Partners was founded on the belief that everyone deserves access to quality legal representation, regardless of their circumstances. For over two decades, we have been at the forefront of immigration legal services, helping thousands of individuals and families navigate complex immigration processes.</p>
              <p>What began as a small legal aid clinic has grown into a comprehensive nonprofit organization serving clients from over 45 countries. Our commitment remains unchanged: to provide accessible, high-quality immigration legal support guided by compassion, expertise, and unwavering dedication to justice.</p>
              <p>We understand that behind every case is a human story—families seeking reunification, individuals fleeing persecution, and communities building new lives. This understanding drives everything we do.</p>
            </div>
            <div className="content-image">
              <div className="image-placeholder">
                <svg width="100%" height="100%" viewBox="0 0 400 300" fill="none">
                  <rect width="400" height="300" fill="var(--off-white)"/>
                  <path d="M200 100 L250 150 L200 200 L150 150 Z" fill="var(--primary-dark-blue)" opacity="0.2"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="brand-values">
        <div className="container">
          <div className="section-header centered">
            <h2>Our Values</h2>
            <p>Four core principles guide our work and define who we are</p>
          </div>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                </svg>
              </div>
              <h3>Change</h3>
              <p>We make a difference. We make things happen by linking the right people and funding for the right projects, improving evidence and making an impact where it really matters. We are responsive to current and pressing issues, but we only support robust proposals and solutions. People are excited by the opportunities we present and the results we demonstrate.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
                  <line x1="9" y1="9" x2="9.01" y2="9"></line>
                  <line x1="15" y1="9" x2="15.01" y2="9"></line>
                </svg>
              </div>
              <h3>Innovate</h3>
              <p>Innovation is important in all areas of our work. We seek, champion and facilitate innovation where we are confident of the potential to make a demonstrable impact. We are undaunted by difficult challenges, because our experience, agility and creativity enable us to positively manage the risks inherent to innovation. Our ambition and passion is infectious; inspiring and motivating others to work with us and support our activities.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </div>
              <h3>Connect</h3>
              <p>We connect people, ideas, and resources to create lasting change. Our network spans communities, organizations, and individuals who share our commitment to justice and compassion. Through these connections, we amplify our impact and create opportunities for collaboration that benefit those we serve.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                </svg>
              </div>
              <h3>Nurture</h3>
              <p>We nurture long-term relationships and sustainable solutions. Our commitment extends beyond individual cases to building systems and support networks that create lasting positive change. We invest in the growth and development of our clients, partners, and communities, fostering resilience and self-sufficiency.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="transparency">
        <div className="container">
          <div className="section-header centered">
            <h2>Our Commitment to Transparency</h2>
            <p>We believe in operating with complete openness and accountability</p>
          </div>
          <div className="transparency-grid">
            <div className="transparency-card">
              <h3>Financial Accountability</h3>
              <p>We maintain rigorous financial standards and make our annual reports publicly available. Every dollar is tracked and used efficiently to maximize our impact.</p>
            </div>
            <div className="transparency-card">
              <h3>Outcome Reporting</h3>
              <p>We regularly publish detailed reports on our case outcomes, success rates, and the impact of our services on the communities we serve.</p>
            </div>
            <div className="transparency-card">
              <h3>Ethical Standards</h3>
              <p>Our legal team adheres to the highest ethical standards, ensuring that every client receives fair, honest, and professional representation.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
