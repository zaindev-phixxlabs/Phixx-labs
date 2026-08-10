/* eslint-disable react-hooks/purity */
import React from 'react';
import { 
  Mail,
  Award,
  Code,
  Zap,
  Users,
  TrendingUp,
  Heart,
  Star
} from 'lucide-react';
import './TeamSection.css';

const TeamSection = () => {
  const teamMembers = [
    {
      name: "Muhammad Zain",
      role: "Lead Developer & UI/UX Designer",
      bio: "Passionate about creating seamless digital experiences. 8+ years of expertise in full-stack development and modern design systems.",
      image: "images/zain-profile.png",
      fallbackImage: "https://api.iconify.design/mdi/account.svg?color=%231e293b&width=60&height=60",
      social: {
        linkedin: "https://www.linkedin.com/in/muhammad-zain298/",
        github: "https://github.com/zaindev-phixxlabs/PhixxLabs",
        instagram: null,
        email: "mailto:phixxlabs@gmail.com"
      },
      expertise: ["React", "UI/UX", "Node.js"],
      icon: Code
    },
    {
      name: "Muhammad Ahmad",
      role: "Graphic Designer & Video Editor",
      bio: "Creative visual storyteller with 5+ years of experience in graphic design and video editing. Expert in Adobe Creative Suite and motion graphics.",
      image: "images/ahmad-profile.png",
      fallbackImage: "https://api.iconify.design/mdi/account.svg?color=%231e293b&width=60&height=60",
      social: {
        linkedin: null,
        github: null,
        instagram: "https://www.instagram.com/m.ahmadabbas._/",
        email: "mailto:phixxlabs@gmail.com"
      },
      expertise: ["Graphic Design", "Video Editing", "Motion Graphics"],
      icon: Heart
    }
  ];

//   const stats = [
//     { value: "8+", label: "Years Experience", icon: Award },
//     { value: "50+", label: "Projects Delivered", icon: Code },
//     { value: "24/7", label: "Support Available", icon: Zap },
//     { value: "100%", label: "Client Satisfaction", icon: Users }
//   ];

  // SVG Icons for social media
  const LinkedInIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );

  const GithubIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );

  const InstagramIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );

  return (
    <div className="team-wrapper-white" id="team">
      <div className="team-container-white">
        {/* Header Section */}
        <div className="team-header-white">
          <div className="team-badge-white">
            <div className="team-badge-dot"></div>
            <span>Our People</span>
          </div>
          
          <h1 className="team-title-white">
            Meet the <span className="team-title-highlight">Team</span>
          </h1>
          
          <p className="team-subtitle-white">
            Passionate innovators dedicated to building exceptional solutions
          </p>
        </div>

        {/* Team Grid - 2 Column Layout */}
        <div className="team-grid-white">
          {teamMembers.map((member, idx) => {
            const IconComponent = member.icon;
            return (
              <div key={idx} className="team-card-white">
                <div className="team-card-image-wrapper-white">
                  <div className="team-card-image-white">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      onError={(e) => {
                        e.target.src = member.fallbackImage;
                      }}
                    />
                    <div className="team-card-overlay-white">
                      <div className="team-card-icon-bg-white">
                        <IconComponent size={28} strokeWidth={1.5} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="team-card-content-white">
                  <h3 className="team-card-name-white">{member.name}</h3>
                  <p className="team-card-role-white">{member.role}</p>
                  <div className="team-card-expertise-white">
                    {member.expertise.map((skill, skillIdx) => (
                      <span key={skillIdx} className="team-skill-white">{skill}</span>
                    ))}
                  </div>
                  <p className="team-card-bio-white">{member.bio}</p>
                  <div className="team-social-links-white">
                    {member.social.linkedin && (
                      <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer" className="team-social-link-white">
                        <LinkedInIcon />
                      </a>
                    )}
                    {member.social.github && (
                      <a href={member.social.github} target="_blank" rel="noopener noreferrer" className="team-social-link-white">
                        <GithubIcon />
                      </a>
                    )}
                    {member.social.instagram && (
                      <a href={member.social.instagram} target="_blank" rel="noopener noreferrer" className="team-social-link-white">
                        <InstagramIcon />
                      </a>
                    )}
                    {member.social.email && (
                      <a href={member.social.email} className="team-social-link-white">
                        <Mail size={18} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Stats Section */}
        {/* <div className="team-stats-white">
          {stats.map((stat, idx) => {
            const StatIcon = stat.icon;
            return (
              <div key={idx} className="team-stat-item-white">
                <div className="team-stat-icon-white">
                  <StatIcon size={22} strokeWidth={1.5} />
                </div>
                <div className="team-stat-info-white">
                  <h4>{stat.value}</h4>
                  <p>{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div> */}
      </div>
    </div>
  );
};

export default TeamSection;