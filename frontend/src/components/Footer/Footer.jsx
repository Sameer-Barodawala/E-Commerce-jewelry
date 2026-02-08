import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* Brand Section */}
          <div className="footer-section">
            <h3 className="footer-brand">
              <span className="heart-icon">♥</span>
              Naksh Jewels
            </h3>
            <p className="footer-tagline">
              Where love meets elegance
            </p>
          </div>

          {/* Links Section */}
          <div className="footer-section">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="/">Home</a></li>
              <li><a href="/products">Products</a></li>
              <li><a href="/cart">Cart</a></li>
            </ul>
          </div>

          {/* Contact Section */}
          <div className="footer-section">
            <h4 className="footer-heading">Valentine's Special</h4>
            <p className="footer-text">
              Express your love with our exclusive Valentine's collection
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="footer-bottom">
          <p className="copyright">
            © {currentYear} Naksh Jewels. Made with <span className="heart">♥</span> for special moments
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;