import React from 'react';
import { Star } from 'lucide-react';

const testimonials = [
    {
        name: "Sarah Johnson",
        role: "Patient",
        content: "I've always been afraid of the dentist, but the team at BrightSmile made me feel so comfortable. The best dental experience I've ever had!",
        rating: 5
    },
    {
        name: "Michael Chen",
        role: "Patient",
        content: "Professional, clean, and high-tech. Dr. Smith explained everything clearly and the results of my whitening are amazing.",
        rating: 5
    },
    {
        name: "Emily Davis",
        role: "Patient",
        content: "Great with kids! My daughter actually looks forward to her appointments now. Highly recommend for families.",
        rating: 5
    }
];

const Testimonials = () => {
    return (
        <section id="testimonials" className="section-padding bg-light">
            <div className="container">
                <div className="section-header text-center">
                    <h2 className="section-title">What Our Patients Say</h2>
                    <p className="section-subtitle">Read real stories from our happy smiles</p>
                </div>

                <div className="testimonials-grid">
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="testimonial-card">
                            <div className="stars">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} size={18} fill="#FFD700" color="#FFD700" />
                                ))}
                            </div>
                            <p className="testimonial-content">"{testimonial.content}"</p>
                            <div className="testimonial-author">
                                <div className="author-avatar">
                                    {testimonial.name.charAt(0)}
                                </div>
                                <div className="author-info">
                                    <span className="author-name">{testimonial.name}</span>
                                    <span className="author-role">{testimonial.role}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }
        .testimonial-card {
          background: white;
          padding: 2rem;
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-sm);
        }
        .stars {
          display: flex;
          gap: 4px;
          margin-bottom: 1.5rem;
        }
        .testimonial-content {
          font-style: italic;
          color: var(--color-text-muted);
          margin-bottom: 2rem;
          font-size: 1.125rem;
        }
        .testimonial-author {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .author-avatar {
          width: 48px;
          height: 48px;
          background-color: var(--color-secondary);
          color: var(--color-primary);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 1.25rem;
        }
        .author-info {
          display: flex;
          flex-direction: column;
        }
        .author-name {
          font-weight: 600;
          color: var(--color-text-main);
        }
        .author-role {
          font-size: 0.875rem;
          color: var(--color-text-muted);
        }
      `}</style>
        </section>
    );
};

export default Testimonials;
