"use client";

import AnimatedSection from "./AnimatedSection";
import "./AboutUs.css";

export default function AboutUs() {
  return (
    <section className="section about-us bg-white" id="about">
      <div className="container about-container">
        
        {/* Left Side: Image with Mockup Details */}
        <AnimatedSection direction="right" className="about-image-wrapper">
          <div className="about-image-container">
            <div className="about-image">
              <img 
                src="/about.jpg" 
                alt="Dawn Building Solutions Team" 
                className="img-cover" 
              />
              {/* Play Button Overlay */}
              <div className="play-button-overlay">
                <div className="play-icon">▶</div>
              </div>
            </div>
            
            {/* Decorative Elements matching Mockup */}
            <div className="about-decor-circle"></div>
            <div className="decor-star star-1">✦</div>
            <div className="decor-star star-2">✦</div>
            <div className="decor-star star-3">✦</div>
          </div>
        </AnimatedSection>
        
        {/* Right Side: Text and Stats */}
        <AnimatedSection direction="left" delay={0.2} className="about-content">
          <div className="section-subtitle">
            <span className="line"></span>
            About Us
            <span className="line"></span>
          </div>
          <h2 className="section-title">
            Your Top Choice <span className="text-primary">for<br/> Cleaning Services</span>
          </h2>
          <p className="about-desc">
            Dawn Building Solutions provides top-tier cleaning services for commercial, residential, and post-construction needs. We ensure your space is spotless, hygienic, and welcoming.
          </p>
          
          <div className="about-stats">
            <div className="stat-item">
              <h3 className="stat-number text-primary">6500+</h3>
              <p className="stat-label">Project Completed</p>
            </div>
            <div className="stat-item">
              <h3 className="stat-number text-primary">60+</h3>
              <p className="stat-label">Expert Cleaner</p>
            </div>
            <div className="stat-item">
              <h3 className="stat-number text-primary">99%</h3>
              <p className="stat-label">Satisfied Customer</p>
            </div>
          </div>

          <div className="about-signature-area">
            <div className="signature-font">Jenny Alexander</div>
            <p className="signature-title">Jenny Alexander &bull; CEO</p>
          </div>
        </AnimatedSection>

      </div>
    </section>
  );
}
