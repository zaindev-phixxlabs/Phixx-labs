// PosLandingPage.jsx
import React, {  } from 'react';
import './PosLandingPage.css';
// import { Link } from 'react-router-dom';

const PosLandingPage = () => {
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   const openModal = () => setIsModalOpen(true);
//   const closeModal = () => setIsModalOpen(false);

  return (
    <div className="pos-landing">
      {/* Video Modal */}
      {/* {isModalOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              <i className="fas fa-times"></i>
            </button>
            <div className="video-wrapper">
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                title="POS Demo Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )} */}

      {/* Hero Section - Modern Split Layout */}
      <section className="pos-hero">
        <div className="pos-container">
          <div className="pos-hero-grid">
            <div className="pos-hero-left">
              <div className="pos-badge">
                <i className="fas fa-bolt"></i> Next-Gen POS Platform
              </div>
              <h1 className="pos-hero-title">
                Modern <span className="pos-gradient">POS System</span> Built for Real Businesses
              </h1>
              <p className="pos-hero-text">
                In today's fast-moving retail environment, businesses need a system that is reliable, flexible, and easy to use. 
                Our Point of Sale (POS) solution was designed with exactly this goal in mind. From the very beginning, our objective 
                was to build a fully customizable POS platform that could adapt to the needs of different industries while remaining 
                simple, fast, and cost-efficient.
              </p>
              <div className="pos-hero-buttons">
                {/* <button className="pos-btn pos-btn-primary" onClick={openModal}>
                  <i className="fas fa-play"></i> Watch Demo
                </button> */}
                {/* <Link to="/#projects" className="pos-btn pos-btn-outline">
                  View Projects <i className="fas fa-arrow-right"></i>
                </Link> */}
              </div>
              {/* <div className="pos-stats">
                <div className="pos-stat">
                  <span className="pos-stat-number">6+</span>
                  <span className="pos-stat-label">Industries</span>
                </div>
                <div className="pos-stat">
                  <span className="pos-stat-number">500+</span>
                  <span className="pos-stat-label">Active Stores</span>
                </div>
                <div className="pos-stat">
                  <span className="pos-stat-number">99.9%</span>
                  <span className="pos-stat-label">Uptime</span>
                </div>
              </div> */}
            </div>
            <div className="pos-hero-right">
              <div className="pos-dashboard-card">
                <div className="pos-dashboard-header">
                  <div className="pos-dashboard-dots">
                    <span></span><span></span><span></span>
                  </div>
                  <span>Real‑Time Dashboard</span>
                  <i className="fas fa-chart-line"></i>
                </div>
                <div className="pos-dashboard-body">
                  <div className="pos-dashboard-metrics">
                    <div className="pos-metric">
                      <span className="pos-metric-value">$12,450</span>
                      <span className="pos-metric-label">Today's Sales</span>
                    </div>
                    <div className="pos-metric">
                      <span className="pos-metric-value">342</span>
                      <span className="pos-metric-label">Items Sold</span>
                    </div>
                  </div>
                  <div className="pos-dashboard-icons">
                    <div className="pos-icon-circle"><i className="fas fa-box"></i></div>
                    <div className="pos-icon-circle"><i className="fas fa-cash-register"></i></div>
                    <div className="pos-icon-circle"><i className="fas fa-chart-pie"></i></div>
                  </div>
                </div>
                <div className="pos-dashboard-footer">
                  <i className="fas fa-check-circle"></i> Used across 6+ industries
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section - Modern Cards */}
      <section className="pos-vision">
        <div className="pos-container">
          <div className="pos-section-header">
            <span className="pos-section-tag">Our Vision</span>
          </div>
          <h2 className="pos-section-title">Simple for users, <span className="pos-gradient">powerful behind the scenes</span></h2>
          <p className="pos-section-subtitle">
            When we started building this POS system, <strong>we had a clear vision:</strong> create a platform that is simple for users but powerful behind the scenes. 
            Many POS systems available are either too <strong>complex, too expensive, or lack flexibility.</strong> Business owners often struggle with systems that cannot 
            adapt to their specific workflows. To solve this problem, we focused on three main principles: Simplicity, Customization, and Efficiency.
          </p>
          <div className="pos-principles-grid">
            <div className="pos-principle-card">
              <div className="pos-principle-icon"><i className="fas fa-magic"></i></div>
              <h3>Simplicity</h3>
              <p>Any employee learns it quickly, no extensive training needed. Our goal is that any business owner or employee can learn it fast.</p>
            </div>
            <div className="pos-principle-card">
              <div className="pos-principle-icon"><i className="fas fa-puzzle-piece"></i></div>
              <h3>Customization</h3>
              <p>Adapts to mobile, clothing, shoes, toys, motorcycles — every workflow. We designed it to adapt to specific workflows.</p>
            </div>
            <div className="pos-principle-card">
              <div className="pos-principle-icon"><i className="fas fa-rocket"></i></div>
              <h3>Efficiency</h3>
              <p>Lightning fast inventory, sales, analytics — real-time sync. powerful enough to handle inventory, sales, analytics.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Section - Modern Chips */}
      <section className="pos-industries">
        <div className="pos-container">
          <div className="pos-section-header">
            <span className="pos-section-tag">Built for real industries</span>
          </div>
          <h2 className="pos-section-title">Deployed & customized for <span className="pos-gradient">multiple sectors</span></h2>
          <p className="pos-section-subtitle">
            So far, we have successfully implemented our POS system for multiple industries. Each industry has its own workflow, product types, 
            and operational needs, so our system was designed to support these variations.
          </p>
          <div className="pos-industry-grid">
            <div className="pos-industry-chip"><i className="fas fa-mobile-alt"></i> Mobile Phone Stores</div>
            <div className="pos-industry-chip"><i className="fas fa-headphones"></i> Mobile Accessories Shops</div>
            <div className="pos-industry-chip"><i className="fas fa-tshirt"></i> Clothing Stores</div>
            <div className="pos-industry-chip"><i className="fas fa-shoe-prints"></i> Shoe Stores</div>
            <div className="pos-industry-chip"><i className="fas fa-motorcycle"></i> Motorcycle Agencies</div>
            <div className="pos-industry-chip"><i className="fas fa-child"></i> Toy Stores</div>
          </div>
          <div className="pos-industry-note">
            <i className="fas fa-circle-check"></i>
            <p>Mobile phone businesses manage variants; accessory shops handle small items; clothing uses sizes/colors; shoe stores sizes; motorcycle agencies vehicle & parts; toy stores seasonal categories. <strong>Our POS handles all.</strong></p>
          </div>
        </div>
      </section>

      {/* Process Section - Modern Timeline */}
      <section className="pos-process">
        <div className="pos-container">
          <div className="pos-section-header">
            <span className="pos-section-tag">Step by step</span>
          </div>
          <h2 className="pos-section-title">Development that <span className="pos-gradient">scales</span></h2>
          <p className="pos-section-subtitle">
            Building a powerful POS system required careful planning and step-by-step development. Our process focused on creating a system 
            that would be scalable, efficient, and easy to maintain.
          </p>
          <div className="pos-steps">
            <div className="pos-step">
              <div className="pos-step-number">01</div>
              <h4>Requirement Analysis</h4>
              <p>We analyzed real retail workflows, inventory handling, sales processes.</p>
            </div>
            <div className="pos-step">
              <div className="pos-step-number">02</div>
              <h4>System Architecture</h4>
              <p>Designed for real-time data, fast speeds, and future scalability.</p>
            </div>
            <div className="pos-step">
              <div className="pos-step-number">03</div>
              <h4>UI/UX Design</h4>
              <p>Clean, intuitive interface; users with minimal tech knowledge can navigate.</p>
            </div>
            <div className="pos-step">
              <div className="pos-step-number">04</div>
              <h4>Development</h4>
              <p>Each module built carefully, tested during process.</p>
            </div>
            <div className="pos-step">
              <div className="pos-step-number">05</div>
              <h4>Optimization & Testing</h4>
              <p>Performance tested with large inventories & high transactions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Modern Grid */}
      <section className="pos-features">
        <div className="pos-container">
          <div className="pos-section-header">
            <span className="pos-section-tag">Powerful features</span>
          </div>
          <h2 className="pos-section-title">Everything you need in a <span className="pos-gradient">modern POS</span></h2>
          <div className="pos-features-grid">
            <div className="pos-feature-card">
              <i className="fas fa-boxes"></i>
              <h3>Inventory Management</h3>
              <p>Track stock, low alerts, variants (size, color, storage).</p>
            </div>
            <div className="pos-feature-card">
              <i className="fas fa-chart-line"></i>
              <h3>Sales Tracking</h3>
              <p>Real‑time analytics, reports, and insights.</p>
            </div>
            <div className="pos-feature-card">
              <i className="fas fa-cloud-sun"></i>
              <h3>Cloud POS</h3>
              <p>Firebase sync, access anywhere, real‑time data.</p>
            </div>
            <div className="pos-feature-card">
              <i className="fas fa-barcode"></i>
              <h3>Barcode scanning</h3>
              <p>Fast checkout & inventory updates.</p>
            </div>
            <div className="pos-feature-card">
              <i className="fas fa-palette"></i>
              <h3>Product variants</h3>
              <p>Size, color, storage, model — fully supported.</p>
            </div>
            <div className="pos-feature-card">
              <i className="fas fa-users"></i>
              <h3>Customer management</h3>
              <p>Loyalty, purchase history, and profiling.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {/* <section className="pos-cta">
        <div className="pos-container">
          <div className="pos-cta-card">
            <h2>Ready to transform your business?</h2>
            <p>Join hundreds of retailers using our modern POS system.</p>
            <div className="pos-cta-buttons">
              <button className="pos-btn pos-btn-white" onClick={openModal}>
                <i className="fas fa-play"></i> Watch Demo
              </button>
              <a href="#" className="pos-btn pos-btn-outline-light">
                Contact Sales
              </a>
            </div>
          </div>
        </div>
      </section> */}
    </div>
  );
};

export default PosLandingPage;