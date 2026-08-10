/* eslint-disable react-hooks/purity */
import React from 'react';
import { 
  ShoppingBag, 
  Smartphone, 
  Bike, 
  ToyBrick, 
  Shirt, 
  Award,
  ExternalLink,
  TrendingUp,
  Layers,
  BarChart
} from 'lucide-react';
import './ProjectsSection.css';

const ProjectsSection = () => {
  const projects = [
    {
      title: "Mobile POS",
      description: "Complete mobile POS solution for small shops. Track stock, manage sales, and handle daily accounts on the go. Simple, fast, and reliable.",
      image: "images/MOBILE-IMAGE.png",
      fallbackImage: "https://placehold.co/600x400/6366f1/white?text=Mobile+POS",
      tags: ["Inventory", "Billing", "Sales"],
      link: "mobilepos/",
      icon: Smartphone,
      gradient: "gradient-1"
    },
    {
      title: "Clothing POS",
      description: "Tailored for clothing retailers. Manage sizes, colors, and categories. Quick checkout and customer purchase history.",
      image: "images/CLOTHS-SHOES-TOYS-IMG.png",
      fallbackImage: "https://placehold.co/600x400/a855f7/white?text=Clothing+POS",
      tags: ["Fashion", "Inventory", "Billing"],
      link: "clothingpos/",
      icon: Shirt,
      gradient: "gradient-2"
    },
    {
      title: "Bike POS",
      description: "Designed for bike workshops and dealers. Manage bike sales, spare parts, and service records in one system.",
      image: "images/MOTER-IMAGE.png",
      fallbackImage: "https://placehold.co/600x400/ec4899/white?text=Bike+POS",
      tags: ["Spare Parts", "Billing", "Service"],
      link: "motorcyclepos/",
      icon: Bike,
      gradient: "gradient-3"
    },
    {
      title: "Toy POS",
      description: "Easy-to-use POS for toy stores. Track stock, apply discounts, and manage promotions for happy customers.",
      image: "images/CLOTHS-SHOES-TOYS-IMG.png",
      fallbackImage: "https://placehold.co/600x400/14b8a6/white?text=Toy+POS",
      tags: ["Kids", "Inventory", "Discounts"],
      link: "toypos/",
      icon: ToyBrick,
      gradient: "gradient-4"
    },
    {
      title: "Shoe POS",
      description: "Perfect for shoe retailers. Handle different sizes, brands, and customer preferences with smooth billing.",
      image: "images/CLOTHS-SHOES-TOYS-IMG.png",
      fallbackImage: "https://placehold.co/600x400/f59e0b/white?text=Shoe+POS",
      tags: ["Footwear", "Sizes", "Sales"],
      link: "shoepos/",
      icon: ShoppingBag,
      gradient: "gradient-5"
    },
    {
      title: "Rewards Engine",
      description: "Secure rewards & payment platform. Smooth transactions, user account management, and reliable reward tracking.",
      image: "images/Rewards-image.jpg",
      fallbackImage: "https://placehold.co/600x400/8b5cf6/white?text=Rewards+Engine",
      tags: ["Payments", "Rewards", "Secure"],
      link: "/rewards-platform/",
      icon: Award,
      gradient: "gradient-6"
    }
  ];

  return (
    <div className="projects-wrapper" id="projects">
      {/* Background Elements */}
      <div className="projects-bg">
        <div className="projects-gradient-1"></div>
        <div className="projects-gradient-2"></div>
        <div className="projects-gradient-3"></div>
      </div>

      {/* Floating Particles */} 
      <div className="projects-particles">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i}
            className="projects-particle"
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

      <div  className="projects-container">
        <div className="projects-header">
          <div className="projects-badge">
            <div className="projects-badge-pulse"></div>
            <span>Our Work</span>
          </div>
          
          <h1 className="projects-title">
            Featured <span className="projects-title-gradient">Projects</span>
          </h1>
          
          <p className="projects-subtitle">
            Innovative POS solutions tailored for diverse business needs
          </p>
        </div>

        {/* Projects Grid - 3x2 Layout */}
        <div className="projects-grid">
          {projects.map((project, idx) => {
            const IconComponent = project.icon;
            return (
              <div key={idx} className={`projects-card ${project.gradient}`}>
                <div className="projects-card-image">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    onError={(e) => {
                      e.target.src = project.fallbackImage;
                    }}
                  />
                  <div className="projects-card-overlay">
                    <div className="projects-card-icon">
                      <IconComponent size={32} strokeWidth={1.5} />
                    </div>
                  </div>
                </div>
                <div className="projects-card-content">
                  <h3 className="projects-card-title">{project.title}</h3>
                  <div className="projects-card-tags">
                    {project.tags.map((tag, tagIdx) => (
                      <span key={tagIdx} className="projects-tag">{tag}</span>
                    ))}
                  </div>
                  <p className="projects-card-desc">{project.description}</p>
                  <a href={project.link} className="projects-card-link">
                    <span>View Project</span>
                    <ExternalLink size={16} />
                  </a>
                </div>
                <div className="projects-card-hover-effect"></div>
              </div>
            );
          })}
        </div>

      
      </div>
    </div>
  );
};

export default ProjectsSection;