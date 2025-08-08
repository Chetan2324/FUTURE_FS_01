import React from 'react';
import './Hero.css';
import profilePic from '../assets/profile-pic.png'; // Import your profile picture

const Hero = () => {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-content">
        <h1 className="hero-title">Chetan Sharma</h1>
        <p className="hero-subtitle">Full Stack Developer | Building Seamless Digital Experiences</p>
        <div className="hero-buttons">
          <a href="#projects" className="btn btn-primary">View My Work</a>
          <a href="/resume.pdf" className="btn btn-secondary" target="_blank" rel="noopener noreferrer">Download Resume</a>
        </div>
      </div>
      <div className="hero-image">
        <img src={profilePic} alt="Chetan Sharma" />
      </div>
    </section>
  );
};

export default Hero;