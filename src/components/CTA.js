import React from 'react';
import './CTA.css';

const CTA = () => {
  return (
    <section className="cta">
      <div className="container">
        <h2 className="cta-title">From campsites to cottages—it's all within reach</h2>
        <p className="cta-text">Experience nature at MYS Retreat in Kearney, Ontario.</p>
        <div className="cta-buttons">
          <a href="tel:2498888980" className="btn-primary btn-large">
            Call (249) 888-8980
          </a>
          <a href="mailto:info@mysretreat.com" className="btn-secondary btn-large">
            Email Us
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTA;
