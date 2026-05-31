"use client";

import { useState } from 'react';
import './Navbar.css';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="header-wrapper">
      {/* Top Bar matching mockup */}
      <div className="top-bar bg-primary">
        <div className="container top-bar-container">
          <div className="top-contact">
            <span className="top-item"><span className="icon">📞</span> 416-731-0333 / 647-921-1362</span>
            <span className="top-item"><span className="icon">✉️</span> dbsteam.ca@gmail.com</span>
          </div>
          <div className="top-socials">
            <span className="social-icon">f</span>
            <span className="social-icon">in</span>
            <span className="social-icon">ig</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="navbar">
        <div className="container navbar-container">
          
          <div className="logo">
            <img src="/logo.png" alt="Dawn Building Solutions" className="logo-img" />
          </div>

          <div className="nav-links desktop-only">
            <a href="#home" className="nav-link">Home</a>
            <a href="#services" className="nav-link">Services</a>
            <a href="#about" className="nav-link">About Us</a>
            <a href="#contact-section" className="nav-link">Contact Us</a>
          </div>

          <div className="nav-actions desktop-only">
            <a href="#contact-section" className="btn btn-primary" style={{ padding: '10px 24px', fontSize: '0.9rem' }}>
              Get A Quote
            </a>
          </div>

          <button 
            className="mobile-menu-btn mobile-only"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="mobile-menu mobile-only">
            <a href="#home" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>Home</a>
            <a href="#services" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>Services</a>
            <a href="#about" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>About Us</a>
            <a href="#contact-section" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>Contact Us</a>
            <a href="#contact-section" className="btn btn-primary mt-4" style={{ textAlign: 'center' }} onClick={() => setIsMobileMenuOpen(false)}>
              Get A Quote
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
