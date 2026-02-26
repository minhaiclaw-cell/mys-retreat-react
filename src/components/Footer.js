import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <img src="/images/logo.png" alt="MYS Retreat" className="footer-logo" />
            <p className="footer-text">
              A family-oriented campground located in the heart of beautiful Kearney, Ontario with access to Himbury Lake.
            </p>
          </div>

          <div className="footer-col">
            <h4 className="footer-title">Contact</h4>
            <p className="footer-text">
              2900 Highway 518<br />
              Kearney, ON P0A 1M0
            </p>
            <p className="footer-text">
              (249) 888-8980<br />
              info@mysretreat.com
            </p>
          </div>

          <div className="footer-col">
            <h4 className="footer-title">Quick Links</h4>
            <p className="footer-text">
              <a href="#booking">Book Now</a><br />
              <a href="#accommodations">Accommodations</a><br />
              <a href="#groups">Groups & Events</a><br />
              <a href="#faq">FAQ</a>
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 MYS Retreat. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
