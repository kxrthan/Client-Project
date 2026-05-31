"use client";

import { useState } from "react";
import AnimatedSection from "./AnimatedSection";
import "./FAQ.css";

const faqs = [
  {
    question: "What areas do you service?",
    answer: "We proudly serve the entire metropolitan area and surrounding suburbs. Please contact us for specific availability in your location."
  },
  {
    question: "Do you provide your own cleaning supplies?",
    answer: "Yes, we bring our own professional-grade cleaning supplies and equipment. However, if you have specific products you'd prefer us to use, we're happy to accommodate."
  },
  {
    question: "Are your cleaners insured and bonded?",
    answer: "Absolutely. All our cleaning professionals undergo thorough background checks and are fully insured and bonded for your peace of mind."
  },
  {
    question: "How do I schedule a cleaning service?",
    answer: "You can easily schedule a service by calling us directly, filling out the contact form on our website, or using our online booking system."
  },
  {
    question: "What is your cancellation policy?",
    answer: "We ask for at least 24 hours notice for any cancellations or rescheduling to avoid a cancellation fee."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="section faq bg-light" id="faq">
      <div className="container">
        <AnimatedSection direction="up" className="faq-header text-center">
          <div className="section-subtitle faq-subtitle justify-center">
            <span className="line"></span>
            FAQ
            <span className="line"></span>
          </div>
          <h2 className="section-title">
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>
        </AnimatedSection>
        
        <div className="faq-container">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <AnimatedSection key={index} direction="up" delay={index * 0.1}>
                <div 
                  className={`faq-item ${isOpen ? 'open' : ''}`}
                  onClick={() => toggleFAQ(index)}
                >
                  <div className="faq-question">
                    <h3>{faq.question}</h3>
                    <span className="faq-icon">{isOpen ? '−' : '+'}</span>
                  </div>
                  <div className="faq-answer-wrapper" style={{ height: isOpen ? 'auto' : '0' }}>
                    <div className="faq-answer">
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
