import React from 'react';
import { Stethoscope, Sparkles, Smile, Shield, Activity, Clock } from 'lucide-react';

const services = [
    {
        icon: <Stethoscope size={32} />,
        title: 'General Dentistry',
        description: 'Comprehensive exams, cleanings, and fillings to maintain your oral health.'
    },
    {
        icon: <Sparkles size={32} />,
        title: 'Cosmetic Dentistry',
        description: 'Teeth whitening, veneers, and bonding to enhance your natural smile.'
    },
    {
        icon: <Smile size={32} />,
        title: 'Orthodontics',
        description: 'Straighten your teeth with traditional braces or clear aligners.'
    },
    {
        icon: <Shield size={32} />,
        title: 'Preventative Care',
        description: 'Fluoride treatments and sealants to protect against decay.'
    },
    {
        icon: <Activity size={32} />,
        title: 'Emergency Care',
        description: 'Same-day appointments for toothaches, trauma, and other urgent needs.'
    },
    {
        icon: <Clock size={32} />,
        title: 'Pediatric Dentistry',
        description: 'Gentle and fun dental care tailored specifically for children.'
    }
];

const Services = () => {
    return (
        <section id="services" className="section-padding bg-light">
            <div className="container">
                <div className="section-header text-center">
                    <h2 className="section-title">Our Services</h2>
                    <p className="section-subtitle">Comprehensive care for the whole family</p>
                </div>

                <div className="services-grid">
                    {services.map((service, index) => (
                        <div key={index} className="service-card">
                            <div className="icon-wrapper">
                                {service.icon}
                            </div>
                            <h3>{service.title}</h3>
                            <p>{service.description}</p>
                            <a href="#" className="learn-more">Learn more →</a>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
        .section-header {
          margin-bottom: 4rem;
        }
        .section-title {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }
        .section-subtitle {
          font-size: 1.125rem;
          color: var(--color-text-muted);
          max-width: 600px;
          margin: 0 auto;
        }
        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }
        .service-card {
          background: white;
          padding: 2rem;
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-sm);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          border: 1px solid transparent;
        }
        .service-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-lg);
          border-color: var(--color-secondary);
        }
        .icon-wrapper {
          display: inline-flex;
          padding: 1rem;
          background-color: var(--color-secondary);
          color: var(--color-primary);
          border-radius: var(--radius-full);
          margin-bottom: 1.5rem;
        }
        .service-card h3 {
          font-size: 1.25rem;
          margin-bottom: 1rem;
          color: var(--color-text-main);
        }
        .service-card p {
          color: var(--color-text-muted);
          margin-bottom: 1.5rem;
        }
        .learn-more {
          color: var(--color-primary);
          font-weight: 600;
          font-size: 0.875rem;
        }
        .learn-more:hover {
          text-decoration: underline;
        }
      `}</style>
        </section>
    );
};

export default Services;
