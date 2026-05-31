import AnimatedSection from "./AnimatedSection";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer bg-secondary" id="footer">
      <div className="container">
        <AnimatedSection direction="up" className="footer-main">
          
          {/* Column 1: Brand */}
          <div className="footer-col brand-col">
            <h4 className="footer-heading">Dawn Building Solutions</h4>
            <p className="footer-desc">
              Toronto's premier choice for commercial, residential, and post-construction cleaning. We bring unparalleled hygiene and brilliance to every space.
            </p>
            <div className="footer-socials">
              <a href="#" className="social-link">f</a>
              <a href="#" className="social-link">in</a>
              <a href="#" className="social-link">ig</a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-col">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#services">Our Services</a></li>
              <li><a href="#testimonials">Testimonials</a></li>
              <li><a href="#contact-section">Get a Quote</a></li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="footer-col">
            <h4 className="footer-heading">Our Services</h4>
            <ul className="footer-links">
              <li><a href="#services">Commercial Cleaning</a></li>
              <li><a href="#services">Residential Cleaning</a></li>
              <li><a href="#services">Post-Construction</a></li>
              <li><a href="#services">Office & Gyms</a></li>
              <li><a href="#services">Window Cleaning</a></li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="footer-col contact-col">
            <h4 className="footer-heading">Contact Us</h4>
            <ul className="footer-contact-list">
              <li>
                <span className="contact-icon">📍</span>
                <span>1 Cardiff Rd, Toronto, ON M4P 0G2</span>
              </li>
              <li>
                <span className="contact-icon">📞</span>
                <span>416-731-0333 / 647-921-1362</span>
              </li>
              <li>
                <span className="contact-icon">✉️</span>
                <span>dbsteam.ca@gmail.com</span>
              </li>
            </ul>
          </div>

        </AnimatedSection>

        {/* Copyright Bar */}
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Dawn Building Solutions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
