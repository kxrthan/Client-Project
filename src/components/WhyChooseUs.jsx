import AnimatedSection from "./AnimatedSection";
import "./WhyChooseUs.css";

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: "💰",
      title: "Affordable Price",
      description: "Competitive pricing without compromising on the quality of our premium cleaning services."
    },
    {
      icon: "👷",
      title: "Professional Team",
      description: "Our dedicated staff are highly trained, background-checked, and committed to excellence."
    }
  ];

  return (
    <section className="section why-choose bg-white" id="why-choose-us">
      <div className="container">
        <AnimatedSection direction="up" className="why-header">
          <div className="why-title-area">
            <div>
              <div className="section-subtitle">
                <span className="line"></span>
                Why Choose Us
                <span className="line"></span>
              </div>
              <h2 className="section-title" style={{ marginBottom: 0 }}>
                Why Choose Our <span className="text-primary">Professional Solutions</span>
              </h2>
            </div>
            {/* Top Right Button exactly like Mockup */}
            <button className="btn btn-secondary-filled" style={{ borderRadius: '999px', padding: '12px 32px', backgroundColor: '#fbbc04', color: '#000' }}>Get A Quote</button>
          </div>
        </AnimatedSection>

        <div className="why-content-area">
          <AnimatedSection direction="right" className="why-image-wrapper">
            <div className="why-image">
              <img 
                src="https://images.unsplash.com/photo-1527515862127-a4fc05baf7a5?auto=format&fit=crop&q=80&w=600" 
                alt="Professional Equipment" 
                className="why-img-cover" 
              />
            </div>
          </AnimatedSection>
          
          <AnimatedSection direction="left" delay={0.2} className="why-features-wrapper">
            <div className="reasons-grid">
              {reasons.map((reason, index) => (
                <div key={index} className="reason-item">
                  <div className="reason-icon-wrapper">
                    <div className="reason-icon">{reason.icon}</div>
                  </div>
                  <div className="reason-text">
                    <h3 className="reason-title">{reason.title}</h3>
                    <p className="reason-desc">{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
