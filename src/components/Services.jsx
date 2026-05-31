"use client";

import { useRef, useState } from "react";
import AnimatedSection from "./AnimatedSection";
import "./Services.css";

export default function Services() {
  const carouselRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    if (carouselRef.current && carouselRef.current.children.length > 0) {
      const scrollPos = carouselRef.current.scrollLeft;
      const itemWidth = carouselRef.current.children[0].offsetWidth;
      const gap = 24;
      const newIndex = Math.round(scrollPos / (itemWidth + gap));
      if (newIndex !== activeIndex) {
        setActiveIndex(newIndex);
      }
    }
  };

  const scrollLeft = () => {
    if (carouselRef.current) {
      const itemWidth = carouselRef.current.children[0].offsetWidth;
      const gap = 24;
      carouselRef.current.scrollBy({ left: -(itemWidth + gap), behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (carouselRef.current) {
      const itemWidth = carouselRef.current.children[0].offsetWidth;
      const gap = 24;
      carouselRef.current.scrollBy({ left: (itemWidth + gap), behavior: 'smooth' });
    }
  };

  const services = [
    {
      title: "Commercial Cleaning",
      description: "Comprehensive cleaning for large scale commercial properties.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Residential Cleaning",
      description: "Detailed home cleaning services tailored for your private residence.",
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Office Cleaning",
      description: "Keep your workspace pristine and highly productive.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Restaurant Cleaning",
      description: "Deep sanitization for dining areas and professional kitchens.",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Gym Sanitization",
      description: "Thorough disinfecting for high-traffic fitness environments.",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Post-Construction",
      description: "Heavy-duty dust removal and cleanup for newly built spaces.",
      image: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Window Cleaning",
      description: "Crystal clear, streak-free window washing for any building.",
      image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=600"
    }
  ];

  return (
    <section className="section services bg-primary" id="services">
      <div className="container">
        <AnimatedSection direction="up" className="services-header">
          <div className="services-title-area">
            <div>
              <div className="section-subtitle services-subtitle">
                <span className="line light-line"></span>
                Our Services
                <span className="line light-line"></span>
              </div>
              <h2 className="section-title text-white" style={{ marginBottom: 0 }}>
                Explore Our <br/>
                <span className="text-secondary">Cleaning Services</span>
              </h2>
            </div>
            {/* Left and Right Navigation Arrows */}
            <div className="carousel-nav">
              <button className="carousel-btn" onClick={scrollLeft} aria-label="Scroll Left">
                &#8592;
              </button>
              <button className="carousel-btn" onClick={scrollRight} aria-label="Scroll Right">
                &#8594;
              </button>
            </div>
          </div>
        </AnimatedSection>
        
        <div className="services-carousel-wrapper">
          <div className="services-carousel-track" ref={carouselRef} onScroll={handleScroll}>
            {services.map((service, index) => {
              const isFirstVisible = index === activeIndex;
              return (
                <AnimatedSection key={index} direction="up" delay={index * 0.1} className="carousel-item">
                  <div className={`service-card mockup-card ${isFirstVisible ? 'highlight-card' : 'standard-card'}`}>
                    <div className="service-card-content">
                      <h3 className="service-title">{service.title}</h3>
                      <p className="service-desc">{service.description}</p>
                    </div>
                    <div className="service-img-container">
                      <img src={service.image} alt={service.title} className="service-img-cover" />
                      <button className={`service-action-btn ${isFirstVisible ? 'action-red' : 'action-yellow'}`}>
                        <span>↗</span>
                      </button>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
