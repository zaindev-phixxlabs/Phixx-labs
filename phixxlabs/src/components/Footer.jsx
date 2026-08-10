import React from 'react';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="modern-footer">
      {/* Tech Design Background Elements */}
      <div className="footer-bg-tech">
        <div className="tech-line"></div>
        <div className="tech-line"></div>
        <div className="tech-line"></div>
        <div className="tech-dots"></div>
        <div className="tech-grid"></div>
        <div className="tech-circuit"></div>
      </div>
      
      <div className="footer-container">
        {/* Main Footer Content */}
        <div className="footer-main">
          {/* Brand Column */}
          <div className="footer-brand-col">
            <div className="footer-logo-wrapper">
              <div className="footer-logo-icon">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16 4L4 10L16 16L28 10L16 4Z" stroke="url(#gradient)" strokeWidth="1.5" fill="none"/>
                  <path d="M4 16L16 22L28 16" stroke="url(#gradient)" strokeWidth="1.5" fill="none"/>
                  <path d="M4 22L16 28L28 22" stroke="url(#gradient)" strokeWidth="1.5" fill="none"/>
                  <defs>
                    <linearGradient id="gradient" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#3B82F6"/>
                      <stop offset="1" stopColor="#8B5CF6"/>
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <h3 className="footer-brand-name">PHIXX<span>LABS</span></h3>
            </div>
            <p className="footer-brand-desc">
              Crafting digital excellence through innovative frontend, UI/UX, 
              graphics & video production. We bring ideas to life with code and creativity.
            </p>
            <div className="footer-social-links">
              <a href="https://x.com/PhixxL42151" className="footer-social-icon" target="_blank" rel="noopener noreferrer">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" fill="currentColor"/>
                </svg>
              </a>
              <a href="https://www.facebook.com/share/16MEXFdYsg/" className="footer-social-icon" target="_blank" rel="noopener noreferrer">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" fill="currentColor"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="footer-links-col">
            <h4 className="footer-col-title">Quick Links</h4>
            <ul className="footer-nav">
              <li><a href="/">Home</a></li>
              <li><a href="/about/">About Us</a></li>
              <li><a href="/#services">Services</a></li>
              <li><a href="/#projects">Projects</a></li>
              <li><a href="/Features/">Features</a></li>
              {/* <li><a href="/blog/">Blog</a></li> */}
            </ul>
          </div>

          {/* Projects Column */}
          <div className="footer-links-col">
            <h4 className="footer-col-title">Our Projects</h4>
            <ul className="footer-nav">
              <li><a href="/mobilepos/">Mobile POS System</a></li>
              <li><a href="/clothingpos/">Clothing POS</a></li>
              <li><a href="/shoepos/">Shoe POS</a></li>
              <li><a href="/rewards-platform/">Rewards Platform</a></li>
              <li><a href="/motorcyclepos/">Bike POS</a></li>
              {/* <li><a href="/ecommerce/">E-Commerce Suite</a></li> */}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="footer-contact-col">
            <h4 className="footer-col-title">Get In Touch</h4>
            <ul className="footer-contact-list">
              <li>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 6L12 13L2 6M22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6L12 13L22 6Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                </svg>
                <span>phixxlabs@gmail.com</span>
              </li>
              <li>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 16.92V19C22 20.1 21.1 21 20 21C10.6 21 3 13.4 3 4C3 2.9 3.9 2 5 2H7.1C7.9 2 8.6 2.6 8.7 3.4L9 6.3C9.1 7 8.7 7.6 8.1 7.9L5.7 9.2C7.1 12.1 9.9 14.9 12.8 16.3L14.1 13.9C14.4 13.3 15 12.9 15.7 13L18.6 13.3C19.4 13.4 20 14.1 20 14.9V16.92Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                </svg>
                <span>0302-7075521</span>
              </li>
              <li>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C8.13 2 5 5.13 5 9C5 13.17 9 18 12 21.5C15 18 19 13.17 19 9C19 5.13 15.87 2 12 2Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                  <circle cx="12" cy="9" r="3" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                </svg>
                <span>Gojra City, Pakistan</span>
              </li>
              <li>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                  <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                  <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                </svg>
                <span>0323-0125780</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="footer-copyright">
              © {currentYear} <span>PHIXX LABS</span>. All rights reserved. 
              Crafted with <span className="footer-heart">❤️</span> for innovation.
            </p>
            {/* <div className="footer-payment">
              <svg width="38" height="24" viewBox="0 0 38 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="38" height="24" rx="2" fill="#1A1F36"/>
                <path d="M11.5 8.5H8.8L10.4 15.5H13.1L11.5 8.5Z" fill="white"/>
                <circle cx="25" cy="12" r="5" fill="#EB001B" fillOpacity="0.8"/>
                <circle cx="30" cy="12" r="5" fill="#F79E1B" fillOpacity="0.8"/>
              </svg>
              <svg width="38" height="24" viewBox="0 0 38 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="38" height="24" rx="2" fill="#1A1F36"/>
                <path d="M11.5 15.5H26.5V8.5H11.5V15.5Z" fill="white" fillOpacity="0.9"/>
                <path d="M14 12C14 10.5 14.8 9.2 16 8.5C14.8 7.8 13.4 7.5 12 7.5C9.5 7.5 7.5 9.5 7.5 12C7.5 14.5 9.5 16.5 12 16.5C13.4 16.5 14.8 16.2 16 15.5C14.8 14.8 14 13.5 14 12Z" fill="url(#paypal-gradient)"/>
                <defs>
                  <linearGradient id="paypal-gradient" x1="7.5" y1="7.5" x2="16" y2="16.5" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#003087"/>
                    <stop offset="1" stopColor="#009CDE"/>
                  </linearGradient>
                </defs>
              </svg>
            </div> */}
          </div>
        </div>
      </div>
    </footer>
  );
}