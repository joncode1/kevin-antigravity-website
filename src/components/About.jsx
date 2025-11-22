import React from 'react';
import { CheckCircle } from 'lucide-react';

const About = () => {
    return (
        <section id="about" className="section-padding">
            <div className="container about-container">
                <div className="about-image">
                    <img
                        src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=2000&ixlib=rb-4.0.3"
                        alt="Friendly Dentist"
                    />
                    <div className="experience-badge">
                        <span className="years">15+</span>
                        <span>Years of Excellence</span>
                    </div>
                </div>

                <div className="about-content">
                    <h2>Why Choose BrightSmile?</h2>
                    <p className="lead">We combine advanced technology with a gentle touch to provide the best dental care experience.</p>
                    <p>At BrightSmile Dental, we believe that a visit to the dentist should be a positive experience. Our team of experienced professionals is dedicated to making you feel comfortable and cared for from the moment you walk through our doors.</p>

                    <ul className="feature-list">
                        <li>
                            <CheckCircle size={20} className="check-icon" />
                            <span>State-of-the-art technology</span>
                        </li>
                        <li>
                            <CheckCircle size={20} className="check-icon" />
                            <span>Comfortable, relaxing environment</span>
                        </li>
                        <li>
                            <CheckCircle size={20} className="check-icon" />
                            <span>Transparent pricing & insurance support</span>
                        </li>
                        <li>
                            <CheckCircle size={20} className="check-icon" />
                            <span>Emergency appointments available</span>
                        </li>
                    </ul>

                    <button className="btn btn-primary">Meet Our Team</button>
                </div>
            </div>

            <style>{`
        .about-container {
          display: grid;
          grid-template-columns: 1fr;
          gap: 4rem;
          align-items: center;
        }
        .about-image {
          position: relative;
          border-radius: var(--radius-lg);
          overflow: hidden;
        }
        .about-image img {
          width: 100%;
          height: auto;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
        }
        .experience-badge {
          position: absolute;
          bottom: 2rem;
          right: 2rem;
          background: white;
          padding: 1.5rem;
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-lg);
          text-align: center;
          display: flex;
          flex-direction: column;
        }
        .years {
          font-size: 2rem;
          font-weight: 800;
          color: var(--color-primary);
          line-height: 1;
        }
        .about-content h2 {
          font-size: 2.5rem;
          margin-bottom: 1.5rem;
        }
        .lead {
          font-size: 1.25rem;
          color: var(--color-primary);
          margin-bottom: 1.5rem;
          font-weight: 500;
        }
        .about-content p {
          color: var(--color-text-muted);
          margin-bottom: 2rem;
        }
        .feature-list {
          list-style: none;
          margin-bottom: 2.5rem;
        }
        .feature-list li {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
          font-weight: 500;
        }
        .check-icon {
          color: var(--color-accent);
        }

        @media (min-width: 992px) {
          .about-container {
            grid-template-columns: 1fr 1fr;
          }
          .about-image {
            order: 2;
          }
          .about-content {
            order: 1;
          }
        }
      `}</style>
        </section>
    );
};

export default About;
