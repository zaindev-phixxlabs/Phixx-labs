import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowRight, Zap } from "lucide-react";
import "./PhixxNavbar.css";

export default function PhixxNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/About" },
    { name: "Services", path: "/#services" },
    { name: "Projects", path: "/#projects" },
    { name: "Features", path: "/Features" },
    { name: "Team", path: "/#team" },
    { name: "Contact", path: "/#contact" },
  ];

  const isActive = (path) => {
    if (path.includes("#")) {
      return location.pathname === "/" && window.location.hash === path;
    }
    return location.pathname === path;
  };

  const handleClick = (e, path) => {
    if (path.includes("#")) {
      e.preventDefault();
      const sectionId = path.split("#")[1];
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        window.history.pushState(null, null, path);
      }
    }
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
        <div className="navbar-container">
          <div className="navbar-wrapper">
            {/* Logo */}
            <Link to="/" className="navbar-logo">
              <div className="navbar-logo-wrapper">
                <div className="navbar-logo-icon">
                  <img 
                    src="/images/logo.jpg" 
                    alt="PhixxLabs" 
                    className="navbar-logo-image"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://via.placeholder.com/40x40?text=P";
                    }}
                  />
                </div>
                <div className="navbar-logo-text">
                  <span className="navbar-logo-main">PhixxLabs</span>
                  <span className="navbar-logo-tagline">Innovation Labs</span>
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="navbar-links">
              {navLinks.map((link, i) => (
                <Link
                  key={i}
                  to={link.path}
                  onClick={(e) => handleClick(e, link.path)}
                  className={`navbar-link ${isActive(link.path) ? "navbar-link-active" : ""}`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="navbar-cta">
              <button className="navbar-cta-button">
                <span>Get Started</span>
                <ArrowRight size={18} className="navbar-cta-icon" />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="navbar-mobile-btn"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          <div className={`navbar-mobile-menu ${menuOpen ? "navbar-mobile-menu-open" : ""}`}>
            <div className="navbar-mobile-menu-content">
              {navLinks.map((link, i) => (
                <Link
                  key={i}
                  to={link.path}
                  onClick={(e) => {
                    handleClick(e, link.path);
                    setMenuOpen(false);
                  }}
                  className={`navbar-mobile-link ${isActive(link.path) ? "navbar-mobile-link-active" : ""}`}
                >
                  {link.name}
                </Link>
              ))}
              <button className="navbar-mobile-cta">
                Get Started
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </nav>
      <div className="navbar-spacer" />
    </>
  );
}