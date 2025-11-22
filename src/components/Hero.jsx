import React from 'react';
import { Calendar, ArrowRight } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="container hero-container">
                <div className="hero-content">
                    <div className="badge">New Patients Welcome</div>
                    <h1>Your Smile, Our <span className="text-accent">Passion</span></h1>
                    <p>Experience state-of-the-art dental care in a comfortable and relaxing environment. We are dedicated to giving you the healthy, beautiful smile you deserve.</p>
                    <div className="hero-buttons">
                        <button className="btn btn-primary">
                            <Calendar size={18} style={{ marginRight: '8px' }} />
                            Book Online
                        </button>
                        <button className="btn btn-outline">
                            Learn More <ArrowRight size={18} style={{ marginLeft: '8px' }} />
                        </button>
                    </div>
                    <div className="stats">
                        <div className="stat-item">
                            <span className="stat-number">15+</span>
                            <span className="stat-label">Years Exp.</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-number">5k+</span>
                            <span className="stat-label">Happy Patients</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-number">4.9</span>
                            <span className="stat-label">Google Rating</span>
                        </div>
                    </div>
                </div>
                <div className="hero-image">
                    <img
                        src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=2068&ixlib=rb-4.0.3"
                        alt="Modern Dental Office"
                    />
                    <div className="image-overlay"></div>
                </div>
            </div>

            <style>{`
        .hero {
          padding: 4rem 0;
          background: linear-gradient(to right, var(--color-bg-light) 50%, white 50%);
          overflow: hidden;
        }
        .hero-container {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
          align-items: center;
        }
        .hero-content {
          max-width: 600px;
        }
        .badge {
          display: inline-block;
          padding: 0.5rem 1rem;
          background-color: var(--color-secondary);
          color: var(--color-primary);
          border-radius: var(--radius-full);
          font-size: 0.875rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
        }
        h1 {
          font-size: 2.5rem;
          margin-bottom: 1.5rem;
          line-height: 1.1;
        }
        p {
          font-size: 1.125rem;
          color: var(--color-text-muted);
          margin-bottom: 2rem;
        }
        .hero-buttons {
          display: flex;
          gap: 1rem;
          margin-bottom: 3rem;
          flex-wrap: wrap;
        }
        .stats {
          display: flex;
          gap: 2rem;
          border-top: 1px solid #e5e5e5;
          padding-top: 2rem;
        }
        .stat-number {
          display: block;
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--color-primary);
        }
        .stat-label {
          font-size: 0.875rem;
          color: var(--color-text-muted);
        }
        .hero-image {
          position: relative;
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-lg);
        }
        .hero-image img {
          width: 100%;
          height: auto;
          display: block;
        }

        @media (min-width: 992px) {
          .hero {
            padding: 6rem 0;
          }
          .hero-container {
            grid-template-columns: 1fr 1fr;
          }
          h1 {
            font-size: 3.5rem;
          }
        }
        @media (max-width: 991px) {
          .hero {
            background: var(--color-bg-light);
          }
        }
      `}</style>
        </section>
    );
};

export default Hero;
