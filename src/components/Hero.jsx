import AnimatedSection from "./AnimatedSection";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero bg-bg" id="home">
      <div className="container hero-container">
        <AnimatedSection direction="right" className="hero-content">
          <div className="hero-badge">
            <span className="badge-icon-img">🧴</span>
            The Best Cleaning Services Solution
          </div>
          <h1 className="hero-title">
            <span className="text-primary">Professional Cleaning</span><br/> Services Provider
          </h1>
          <p className="hero-description">
            Dawn Building Solutions offers exceptional cleaning services tailored for Offices, Restaurants, Gyms, Post-Construction, and Window Cleaning. Let our professional team handle it all.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary">Explore More &rarr;</button>
            <a href="#services" className="hero-link">View All Services</a>
          </div>
        </AnimatedSection>

        <AnimatedSection direction="left" delay={0.2} className="hero-images">
          <div className="image-composition">
            {/* The main circular image */}
            <div className="img-main">
              <img 
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=800" 
                alt="Professional Cleaning" 
                className="img-cover" 
              />
              {/* Floating badges matching mockup */}
              <div className="floating-badge mockup-badge top-right">
                <span className="icon-circle">👥</span> Professional Teams
              </div>
              <div className="floating-badge mockup-badge bottom-left">
                <span className="icon-circle">🏷️</span> Affordable Pricing
              </div>
            </div>
            
            {/* The smaller circular image */}
            <div className="img-secondary">
              <img 
                src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=400" 
                alt="Office Cleaning" 
                className="img-cover" 
              />
            </div>
            
            {/* Decorative elements */}
            <div className="decor decor-dot-yellow"></div>
            <div className="decor decor-dot-red"></div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
