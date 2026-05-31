"use client";

import AnimatedSection from "./AnimatedSection";
import "./Contact.css";

export default function Contact() {
  return (
    <section className="section contact" id="contact-section">
      <div className="container contact-container">
        <AnimatedSection direction="up" className="contact-header text-center">
          <div className="section-subtitle justify-center">
            <span className="line"></span>
            Contact Us
            <span className="line"></span>
          </div>
          <h2 className="section-title">
            Get In <span className="text-primary">Touch</span>
          </h2>
          <p className="contact-desc">
            Ready to experience professional cleaning? Fill out the form below and our team will get back to you shortly.
          </p>
        </AnimatedSection>
        
        <div className="contact-content">
          <AnimatedSection direction="right" className="contact-info">
            <div className="info-card bg-secondary text-white">
              <h3 className="info-title">Contact Information</h3>
              <p className="info-text">We are here to help you with all your cleaning needs.</p>
              
              <ul className="info-list">
                <li>
                  <span className="info-icon">📍</span>
                  <span>1 Cardiff Rd, Toronto, ON M4P 0G2, Canada</span>
                </li>
                <li>
                  <span className="info-icon">📞</span>
                  <span>416-731-0333 / 647-921-1362</span>
                </li>
                <li>
                  <span className="info-icon">✉️</span>
                  <span>dbsteam.ca@gmail.com</span>
                </li>
              </ul>
            </div>
          </AnimatedSection>
          
          <AnimatedSection direction="left" delay={0.2} className="contact-form-container">
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input type="text" id="name" placeholder="John Doe" required />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" placeholder="john@example.com" required />
              </div>
              
              <div className="form-group">
                <label htmlFor="service">Service Required</label>
                <select id="service" required>
                  <option value="">Select a service...</option>
                  <option value="commercial">Commercial | Residential</option>
                  <option value="offices">Offices | Restaurants | Gyms</option>
                  <option value="post-construction">Post-Construction | Window Cleaning</option>
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" rows="4" placeholder="How can we help you?" required></textarea>
              </div>
              
              <button type="submit" className="btn btn-primary w-full">Send Message</button>
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
