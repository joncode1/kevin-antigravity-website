import React from 'react';
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-col">
                        <div className="footer-logo">
                            <span className="logo-icon">🦷</span>
                            <span>BrightSmile</span>
                        </div>
                        <p className="footer-desc">Providing quality dental care for the whole family. Your smile is our top priority.</p>
                        <div className="social-links">
                            <a href="#"><Facebook size={20} /></a>
                            <a href="#"><Instagram size={20} /></a>
                            <a href="#"><Twitter size={20} /></a>
                        </div>
                    </div>

                    <div className="footer-col">
                        <h3>Quick Links</h3>
                        <ul className="footer-links">
                            <li><a href="#home">Home</a></li>
                            <li><a href="#services">Services</a></li>
                            <li><a href="#about">About Us</a></li>
                            <li><a href="#testimonials">Testimonials</a></li>
                            <li><a href="#contact">Contact</a></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h3>Services</h3>
                        <ul className="footer-links">
                            <li><a href="#">General Dentistry</a></li>
                            <li><a href="#">Cosmetic Dentistry</a></li>
                            <li><a href="#">Orthodontics</a></li>
                            <li><a href="#">Pediatric Dentistry</a></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h3>Contact Us</h3>
                        <ul className="contact-info">
                            <li>
                                <MapPin size={18} />
                                <span>123 Dental Ave, Suite 100<br />New York, NY 10001</span>
                            </li>
                            <li>
                                <Phone size={18} />
                                <span>(555) 123-4567</span>
                            </li>
                            <li>
                                <Mail size={18} />
                                <span>info@brightsmile.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} BrightSmile Dental. All rights reserved.</p>
                </div>
            </div>

            <style>{`
        .footer {
          background-color: #002a5c; /* Darker blue for footer */
          color: white;
          padding: 4rem 0 1rem;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 3rem;
          margin-bottom: 3rem;
        }
        .footer-logo {
          font-size: 1.5rem;
          font-weight: 800;
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .footer-desc {
          color: #b0c4de;
          margin-bottom: 1.5rem;
          line-height: 1.6;
        }
        .social-links {
          display: flex;
          gap: 1rem;
        }
        .social-links a {
          color: white;
          opacity: 0.8;
          transition: opacity 0.2s;
        }
        .social-links a:hover {
          opacity: 1;
        }
        .footer-col h3 {
          color: white;
          font-size: 1.125rem;
          margin-bottom: 1.5rem;
        }
        .footer-links, .contact-info {
          list-style: none;
        }
        .footer-links li {
          margin-bottom: 0.75rem;
        }
        .footer-links a {
          color: #b0c4de;
        }
        .footer-links a:hover {
          color: white;
          text-decoration: underline;
        }
        .contact-info li {
          display: flex;
          gap: 1rem;
          margin-bottom: 1rem;
          color: #b0c4de;
        }
        .footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          padding-top: 1.5rem;
          text-align: center;
          color: #b0c4de;
          font-size: 0.875rem;
        }
      `}</style>
        </footer>
    );
};

export default Footer;
