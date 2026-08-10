/* eslint-disable react-hooks/purity */
import React from 'react';
import { ArrowRight, Clock, Zap, Code, Layers, Activity } from 'lucide-react';
import './Home.css';

export default function Hero() {
  

  return (
    <div className="hero-wrapper">
      {/* Animated Background Elements */}
      <div className="hero-bg">
        <div className="hero-gradient-1"></div>
        <div className="hero-gradient-2"></div>
        <div className="hero-gradient-3"></div>
        
        {/* Floating Tech Objects */}
        <div className="floating-object obj-1">
          <Code size={48} strokeWidth={1.5} />
        </div>
        <div className="floating-object obj-2">
          <Activity size={40} strokeWidth={1.5} />
        </div>
        <div className="floating-object obj-3">
          <Layers size={44} strokeWidth={1.5} />
        </div>
        <div className="floating-object obj-4">
          <Zap size={48} strokeWidth={1.5} />
        </div>
        
        {/* Moving Particles */}
        {[...Array(30)].map((_, i) => (
          <div 
            key={i} 
            className="moving-particle"
            style={{
              '--x': `${Math.random() * 100}%`,
              '--y': `${Math.random() * 100}%`,
              '--duration': `${Math.random() * 10 + 5}s`,
              '--delay': `${Math.random() * 5}s`,
              '--size': `${Math.random() * 4 + 2}px`
            }}
          ></div>
        ))}
        
        {/* Grid Lines */}
        <div className="hero-grid"></div>
      </div>

      {/* Hero Content */}
      <div className="hero-container">
        <div className="hero-content">
          {/* Badge */}
          <div className="hero-badge">
            <div className="hero-badge-pulse"></div>
            <span>Powered by Next-Gen Technology</span>
            <div className="hero-badge-glow"></div>
          </div>

          {/* Main Heading */}
          <h1 className="hero-heading">
            <span className="hero-heading-line">Innovative</span>
            <span className="hero-heading-gradient">
              Tech Solutions
              <svg className="hero-underline" viewBox="0 0 300 20">
                <path d="M10,15 Q150,25 290,15" stroke="url(#gradientLine)" strokeWidth="3" fill="none"/>
                <defs>
                  <linearGradient id="gradientLine" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3B82F6"/>
                    <stop offset="50%" stopColor="#8B5CF6"/>
                    <stop offset="100%" stopColor="#EC4899"/>
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </h1>

          {/* Description */}
          <p className="hero-description">
            Transform your business with cutting-edge technology solutions. 
            From blockchain to AI, we deliver enterprise-grade software that drives innovation.
          </p>

          {/* CTA Buttons */}
          <div className="hero-buttons">
            <button className="hero-btn hero-btn-primary">
              <span>Get Started</span>
              <ArrowRight size={20} />
            </button>
            <button className="hero-btn hero-btn-secondary">
              <Clock size={20} />
              <span>Learn More</span>
            </button>
          </div>

          {/* Services Strip */}
          

        
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="hero-scroll">
        <div className="hero-scroll-wheel">
          <div className="hero-scroll-dot"></div>
        </div>
        <span>Scroll</span>
      </div>
    </div>
  );
}