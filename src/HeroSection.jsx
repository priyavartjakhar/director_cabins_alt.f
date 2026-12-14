import React, { useEffect, useState } from 'react';
import './styles/heroSection.css';
import heroBg from './assets/images/101.jpg';

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 500);
  }, []);

  return (
    <section className="hero-section">
      {/* Background Image */}
      <div className="video-container">
        <img src={heroBg} alt="Director Cabin workspace" className="bg-video loaded" />
        <div className="video-overlay" />
      </div>

      {/* Top-left Breadcrumb */}
      <nav className={`breadcrumb ${isVisible ? 'visible' : ''}`}>
        <a href="https://www.altfcoworking.com/">Home</a> <span>&gt;</span>
        <a href="https://www.altfcoworking.com/workspace-solutions/">Workspace Solutions</a> <span>&gt;</span>
        <a href="https://www.altfcoworking.com/workspace-solutions/private-office/">Private Office</a> <span>&gt;</span>
        <span className="highlight">Director Cabins</span>
      </nav>

      {/* Hero Content */}
      <div className="content-overlay">
        <div className="hero-text">
          <h1 className="headline">
            <div className={`line ${isVisible ? 'visible' : ''}`}>Your Own Cabin.</div>
            <div className={`line ${isVisible ? 'visible delay' : ''}`}>Without the Overhead.</div>
          </h1>
          <p className={`subhead ${isVisible ? 'visible' : ''}`}>
            For founders, consultants, and business leaders who need a quiet, private workspace to think,
            take calls, meet clients, and get things done. <br />
            <span className="bold-red">No distractions. No leases.</span>
          </p>
          <button className="cta-button">Book a Private Tour</button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
