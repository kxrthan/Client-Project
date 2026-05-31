"use client";

import AnimatedSection from "./AnimatedSection";
import "./Testimonials.css";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah J.",
      designation: "Google Reviewer",
      text: "Dawn Building Solutions provided an excellent post-construction clean. The team was very professional and left our space immaculate.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=150&h=150&q=80"
    },
    {
      name: "Mike T.",
      designation: "Verified Client",
      text: "We use them for our regular office cleaning. They are reliable, thorough, and always communicate well. Highly recommended!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=150&h=150&q=80"
    },
    {
      name: "Emily R.",
      designation: "Local Resident",
      text: "Fantastic service! They did a deep clean of my home and I was blown away by the attention to detail. Will definitely be booking again.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=150&h=150&q=80"
    },
    {
      name: "David C.",
      designation: "Business Owner",
      text: "Great experience with their window cleaning service. Our commercial building looks pristine from the outside. Very professional crew.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=facearea&facepad=2&w=150&h=150&q=80"
    },
    {
      name: "Lisa M.",
      designation: "Gym Manager",
      text: "They handle the cleaning for our gym facility. It's not an easy job, but they always leave the place smelling fresh and completely sanitized.",
      rating: 4,
      image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=facearea&facepad=2&w=150&h=150&q=80"
    }
  ];

  return (
    <section className="section testimonials" id="testimonials" style={{ overflow: 'hidden' }}>
      <div className="container">
        <AnimatedSection direction="up" className="testimonials-header text-center">
          <div className="section-subtitle justify-center">
            <span className="line"></span>
            Testimonials
            <span className="line"></span>
          </div>
          <h2 className="section-title">
            What Our <span className="text-primary">Clients Say</span>
          </h2>
        </AnimatedSection>
      </div>
        
      <div className="testimonials-scroll">
        <div className="testimonials-track">
            {/* Original Items */}
            {testimonials.map((testimonial, index) => (
              <div key={index} className="review-card">
                
                <div className="ribbon-wrapper">
                  <div className="ribbon">
                    <div className="ribbon-name">{testimonial.name}</div>
                    <div className="ribbon-desc">{testimonial.designation}</div>
                  </div>
                  <div className="ribbon-fold"></div>
                </div>

                <div className="review-avatar">
                  <img src={testimonial.image} alt={testimonial.name} />
                </div>

                <div className="review-content">
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={`star ${i < testimonial.rating ? 'active' : 'inactive'}`}>★</span>
                    ))}
                  </div>
                  <p className="review-text">{testimonial.text}</p>
                </div>

              </div>
            ))}
            {/* Duplicated Items for Infinite Scroll */}
            {testimonials.map((testimonial, index) => (
              <div key={`dup-${index}`} className="review-card">
                
                <div className="ribbon-wrapper">
                  <div className="ribbon">
                    <div className="ribbon-name">{testimonial.name}</div>
                    <div className="ribbon-desc">{testimonial.designation}</div>
                  </div>
                  <div className="ribbon-fold"></div>
                </div>

                <div className="review-avatar">
                  <img src={testimonial.image} alt={testimonial.name} />
                </div>

                <div className="review-content">
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={`star ${i < testimonial.rating ? 'active' : 'inactive'}`}>★</span>
                    ))}
                  </div>
                  <p className="review-text">{testimonial.text}</p>
                </div>

              </div>
            ))}
          </div>
        </div>
    </section>
  );
}
