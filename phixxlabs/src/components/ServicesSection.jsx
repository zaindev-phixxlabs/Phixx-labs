/* eslint-disable react-hooks/purity */
import React from 'react';
import { 
  Code2, 
  Video, 
  Image, 
  Search, 
  Layout, 
  Database,
  Users,
  Globe,
  Shield,
  Zap
} from 'lucide-react';
import './ServicesSection.css';

const ServicesSection = () => {
  const services = [
    {
      name: "Web Development",
      icon: Code2,
      description: "Custom, responsive websites with React js, Node.",
      gradient: "gradient-1"
    },
    {
      name: "Video Editing",
      icon: Video,
      description: "Professional editing, effects, subtitles, color correction.",
      gradient: "gradient-2"
    },
    {
      name: "Graphic Design",
      icon: Image,
      description: "Logos, branding, social media posts, banners.",
      gradient: "gradient-3"
    },
    {
      name: "Web Research",
      icon: Search,
      description: "In-depth online research, competitor analysis, trends.",
      gradient: "gradient-4"
    },
    {
      name: "UI/UX Design",
      icon: Layout,
      description: "Intuitive, beautiful interfaces that drive engagement.",
      gradient: "gradient-5"
    },
    {
      name: "Backend (Firebase)",
      icon: Database,
      description: "APIs, database design, robust application logic.",
      gradient: "gradient-6"
    }
  ];

//   const trustIndicators = [
//     { icon: Zap, text: "Agile Methodology" },
//     { icon: Globe, text: "Global Team" },
//     { icon: Shield, text: "Quality Assured" },
//     { icon: Users, text: "24/7 Support" }
//   ];

  return (
    <div className="services-wrapper">
      {/* Background Elements */}
      <div className="services-bg">
        <div className="services-gradient-1"></div>
        <div className="services-gradient-2"></div>
        <div className="services-gradient-3"></div>
      </div>

      {/* Floating Particles */}
      <div className="services-particles">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i}
            className="services-particle"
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

      <div className="services-container">
        <div className="services-header">
          <div className="services-badge">
            <div className="services-badge-pulse"></div>
            <span>Our Services</span>
          </div>
          
          <h1 className="services-title">
            What <span className="services-title-gradient">We Offer</span>
          </h1>
          
          <p className="services-subtitle">
            Comprehensive digital solutions tailored to elevate your business
          </p>
        </div>

        {/* Services Grid - 6 Cards */}
        <div className="services-grid">
          {services.map((service, idx) => {
            const IconComponent = service.icon;
            return (
              <div key={idx} className={`services-card ${service.gradient}`}>
                <div className="services-card-inner">
                  <div className="services-card-icon">
                    <IconComponent size={48} strokeWidth={1.5} />
                  </div>
                  <h3 className="services-card-name">{service.name}</h3>
                  <p className="services-card-desc">{service.description}</p>
                  <div className="services-card-hover-effect"></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Trust Indicators */}
        {/* <div className="services-trust">
          {trustIndicators.map((item, idx) => (
            <div key={idx} className="services-trust-item">
              <item.icon size={14} className="services-trust-icon" />
              <span>{item.text}</span>
            </div>
          ))}
        </div> */}
      </div>
    </div>
  );
};

export default ServicesSection;