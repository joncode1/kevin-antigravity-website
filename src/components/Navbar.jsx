import React, { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <div className="logo">
          <span className="logo-icon">🦷</span>
          <span className="logo-text">BrightSmile<span className="text-accent">Dental</span></span>
        </div>

        {/* Desktop Menu */}
        <div className="desktop-menu">
          <a href="#home" className="nav-link">Home</a>
          <a href="#services" className="nav-link">Services</a>
          <a href="#about" className="nav-link">About Us</a>
          <a href="#testimonials" className="nav-link">Testimonials</a>
        </div>

        <div className="desktop-cta">
          <button className="btn btn-primary">
            <Phone size={18} style={{ marginRight: '8px' }} />
            Book Appointment
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="mobile-menu">
          <a href="#home" onClick={() => setIsOpen(false)}>Home</a>
          <a href="#services" onClick={() => setIsOpen(false)}>Services</a>
          <a href="#about" onClick={() => setIsOpen(false)}>About Us</a>
          <a href="#testimonials" onClick={() => setIsOpen(false)}>Testimonials</a>
          <button className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
            Book Appointment
          </button>
        </div>
      )}

      <style>{`
        .navbar {
          position: sticky;
          top: 0;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          z-index: 1000;
          box-shadow: var(--shadow-sm);
          padding: 1rem 0;
        }
        .navbar-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--color-primary);
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .logo-icon {
          font-size: 1.8rem;
        }
        .desktop-menu {
          display: none;
          gap: 2rem;
        }
        .nav-link {
          font-weight: 500;
          color: var(--color-text-main);
        }
        .nav-link:hover {
          color: var(--color-primary);
        }
        .desktop-cta {
          display: none;
        }
        .mobile-toggle {
          cursor: pointer;
          color: var(--color-primary);
        }
        .mobile-menu {
          position: absolute;
          top: 100%;
          left: 0;
          width: 100%;
          background: white;
          padding: 1rem;
          box-shadow: var(--shadow-md);
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .mobile-menu a {
          font-weight: 500;
          padding: 0.5rem 0;
          border-bottom: 1px solid var(--color-bg-light);
        }

        @media (min-width: 768px) {
          .desktop-menu {
            display: flex;
          }
          .desktop-cta {
            display: block;
          }
          .mobile-toggle {
            display: none;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
