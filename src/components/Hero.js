import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-overlay"></div>
      <img 
        src="/images/hero-bg.jpg" 
        alt="MYS Retreat Campground" 
        className="hero-image"
      />
      <div className="hero-content">
        <h1 className="hero-title">
          Adventure by day,<br />comfort by night.
        </h1>
        <p className="hero-subtitle">
          Design-forward camping and cottages on Himbury Lake—with the comfort of home in the heart of Ontario's wilderness.
        </p>
      </div>
    </section>
  );
};

export default Hero;
