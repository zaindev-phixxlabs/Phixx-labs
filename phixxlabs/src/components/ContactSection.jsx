/* eslint-disable react-hooks/purity */
import React from 'react';
import { Mail, Phone, MapPin, Clock, MessageCircle } from 'lucide-react';
import './ContactSection.css';

const ContactSection = () => {
  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      details: "phixxlabs@gmail.com",
    //   sub: "support@phixxlabs.com"
    },
    {
      icon: Phone,
      title: "Call Us",
      details: "+92 302-7075521",
      sub: "Mon-Fri, 9AM-6PM"
    },
   
    {
      icon: Phone,
      title: "Call Us",
      details: "+92 3230125780",
      sub: "Mon-Fri, 9AM-6PM"
    },
     {
      icon: MapPin,
      title: "Visit Us",
      details: "Gojra City, Punjab, Pakistan",
      sub: "Punjab, Pakistan"
    },
  ];

  return (
    <div className="contact-wrapper" id="contact">
      <div className="contact-container">
        {/* Header */}
        <div className="contact-header">
          <div className="contact-badge">
            <div className="contact-badge-dot"></div>
            <span>Get In Touch</span>
          </div>
          <h1 className="contact-title">
            Let's <span className="contact-title-gradient">Connect</span>
          </h1>
          <p className="contact-subtitle">
            Have a project in mind? We'd love to hear from you
          </p>
        </div>

        {/* Contact Info Grid */}
        <div className="contact-grid">
          {contactInfo.map((info, idx) => {
            const IconComponent = info.icon;
            return (
              <div key={idx} className="contact-card">
                <div className="contact-icon-wrapper">
                  <IconComponent size={28} strokeWidth={1.5} />
                </div>
                <div className="contact-info">
                  <h3>{info.title}</h3>
                  <p className="contact-detail">{info.details}</p>
                  <p className="contact-sub">{info.sub}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* WhatsApp Button */}
        
      </div>
    </div>
  );
};

export default ContactSection;