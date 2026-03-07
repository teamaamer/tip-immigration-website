import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <Image src="/logo-white.svg" alt="TIP Logo" className="footer-logo" width={200} height={50} />
            <p>Trusted Immigration Partners is a nonprofit organization dedicated to providing accessible, high-quality immigration legal services.</p>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/impact">Impact</Link></li>
              <li><Link href="/resources">Resources</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Get Involved</h4>
            <ul>
              <li><Link href="/get-help">Get Legal Help</Link></li>
              <li><Link href="/partner">Partner With Us</Link></li>
              <li><Link href="/partner#volunteer">Volunteer</Link></li>
              <li><Link href="/partner#donate">Donate</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li>Email: info@tipimmigration.org</li>
              <li>Phone: +1 (555) 123-4567</li>
              <li><Link href="/contact">Contact Form</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Trusted Immigration Partners. All rights reserved.</p>
          <div className="footer-links">
            <Link href="#">Privacy Policy</Link>
            <Link href="#">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
