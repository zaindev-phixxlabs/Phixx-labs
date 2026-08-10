/* eslint-disable react-hooks/purity */
import React, { useState } from 'react';
import { 
  Code2, 
  Palette, 
  Image, 
  Video, 
  Landmark,
  ArrowLeft,
  ArrowRight,
  Users,
  Globe,
  Shield,
  Zap
} from 'lucide-react';
import './AboutPhixxLabs.css';

const AboutPhixxLabs = () => {
  const [activeService, setActiveService] = useState(0);
  const [hoveredBubble, setHoveredBubble] = useState(null);

  const services = [
    {
      name: "Frontend Development",
      icon: Code2,
      description: "Modern React, Next.js, and Vue.js applications with responsive design",
      tech: ["React", "Next.js", "TypeScript", "Tailwind"]
    },
    {
      name: "UI/UX Design",
      icon: Palette,
      description: "User-centered design with modern aesthetics and seamless experiences",
      tech: ["Figma", "Adobe XD", "Prototyping", "Wireframing"]
    },
    {
      name: "Graphics Design",
      icon: Image,
      description: "Stunning visuals, branding, and creative assets for your business",
      tech: ["Branding", "Illustrations", "Motion Graphics", "Print Design"]
    },
    {
      name: "Video Content",
      icon: Video,
      description: "Engaging video production, editing, and motion graphics",
      tech: ["Editing", "Animation", "Post-production", "VFX"]
    },
    {
      name: "Fintech Solutions",
      icon: Landmark,
      description: "Secure, scalable financial technology applications",
      tech: ["Payment Integration", "Blockchain", "Banking APIs", "Security"]
    }
  ];

  const bubbles = [
    { text: "WHAT?", color: "purple", desc: "We craft modern, responsive, and scalable digital solutions" },
    { text: "WHY?", color: "yellow", desc: "Client-first mindset with 100% satisfaction guarantee" },
    { text: "WHERE?", color: "blue", desc: "Serving startups, agencies, and enterprises globally" }
  ];

  const trustIndicators = [
    { icon: Zap, text: "Agile Methodology" },
    { icon: Globe, text: "Global Team" },
    { icon: Shield, text: "Quality Assured" },
    { icon: Users, text: "24/7 Support" }
  ];

  return (
    <div className="about-wrapper">
      {/* Background Elements */}
      <div className="about-bg">
        <div className="about-gradient-1"></div>
        <div className="about-gradient-2"></div>
        <div className="about-gradient-3"></div>
        <div className="about-grid"></div>
      </div>

      {/* Floating Particles */}
      <div className="about-particles">
        {[...Array(15)].map((_, i) => (
          <div 
            key={i}
            className="about-particle"
            style={{
              '--x': `${Math.random() * 100}%`,
              '--y': `${Math.random() * 100}%`,
              '--delay': `${Math.random() * 5}s`,
              '--duration': `${3 + Math.random() * 4}s`,
              '--size': `${2 + Math.random() * 4}px`
            }}
          ></div>
        ))}
      </div>

        <div id='about'>
            

        </div>
      {/* Main Container */}
      <div className="about-container">
        <div className="about-content">
          {/* Left Side - Content */}
          <div className="about-left">
            <div className="about-badge">
              <div className="about-badge-pulse"></div>
              <span>Since 2020 • Innovation Hub</span>
              <div className="about-badge-glow"></div>
            </div>
            <h1 className="about-heading">
              <span className="about-heading-gradient">PhixxLabs</span>
            </h1>

            <p className="about-description">
              Founded in 2020, PhixxLabs has grown into a leading digital solutions provider, 
              specializing in frontend web development, UI/UX design, graphics, video content, and fintech applications.
            </p>

            <p className="about-description">
              Our team of expert designers, developers, and strategists collaborate to craft modern, 
              responsive, and scalable solutions that fuel growth and digital innovation.
            </p>

            <p className="about-description">
              With a client-first mindset and commitment to quality, we've successfully delivered 
              10+ projects for startups, agencies, and enterprise-level businesses.
            </p>

            {/* Stats */}
            <div className="about-stats">
              <div className="about-stat">
                <div className="about-stat-number">10+</div>
                <div className="about-stat-label">Projects Delivered</div>
                <div className="about-stat-progress"></div>
              </div>
              <div className="about-stat-divider"></div>
              <div className="about-stat">
                <div className="about-stat-number">7+</div>
                <div className="about-stat-label">Years Experience</div>
                <div className="about-stat-progress"></div>
              </div>
              <div className="about-stat-divider"></div>
              <div className="about-stat">
                <div className="about-stat-number">100%</div>
                <div className="about-stat-label">Client Satisfaction</div>
                <div className="about-stat-progress"></div>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="about-trust">
              {trustIndicators.map((item, idx) => (
                <div key={idx} className="about-trust-item">
                  <item.icon size={12} className="about-trust-icon" />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Services & Expertise */}
          <div className="about-right">
            {/* Speech Bubbles */}
            <div className="about-bubbles">
              {bubbles.map((bubble, idx) => (
                <div 
                  key={idx}
                  className={`about-bubble about-bubble-${bubble.color} ${hoveredBubble === idx ? 'about-bubble-active' : ''}`}
                  onMouseEnter={() => setHoveredBubble(idx)}
                  onMouseLeave={() => setHoveredBubble(null)}
                >
                  <span className="about-bubble-text">{bubble.text}</span>
                  {hoveredBubble === idx && (
                    <div className="about-bubble-tooltip">{bubble.desc}</div>
                  )}
                </div>
              ))}
            </div>

            {/* Services Carousel */}
            <div className="about-services">
              <div className="about-services-header">
                <h3 className="about-services-title">Our Expertise</h3>
                <div className="about-services-nav">
                  <button 
                    className={`about-services-nav-btn ${activeService > 0 ? 'active' : ''}`}
                    onClick={() => setActiveService(prev => Math.max(0, prev - 1))}
                    disabled={activeService === 0}
                  >
                    <ArrowLeft size={16} />
                  </button>
                  <button 
                    className={`about-services-nav-btn ${activeService < services.length - 1 ? 'active' : ''}`}
                    onClick={() => setActiveService(prev => Math.min(services.length - 1, prev + 1))}
                    disabled={activeService === services.length - 1}
                  >
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>

              <div className="about-services-carousel">
                {services.map((service, idx) => {
                  const IconComponent = service.icon;
                  return (
                    <div 
                      key={idx}
                      className={`about-service-card ${activeService === idx ? 'about-service-card-active' : ''}`}
                      style={{ transform: `translateX(-${activeService * 100}%)` }}
                    >
                      <div className="about-service-icon">
                        <IconComponent size={40} strokeWidth={1.5} />
                      </div>
                      <h4 className="about-service-name">{service.name}</h4>
                      <p className="about-service-desc">{service.description}</p>
                      <div className="about-service-tech">
                        {service.tech.map((tech, i) => (
                          <span key={i} className="about-service-tech-tag">{tech}</span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="about-services-dots">
                {services.map((_, idx) => (
                  <button
                    key={idx}
                    className={`about-services-dot ${activeService === idx ? 'about-services-dot-active' : ''}`}
                    onClick={() => setActiveService(idx)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPhixxLabs;