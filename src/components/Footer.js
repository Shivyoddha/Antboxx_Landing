import React from 'react';
import logo from '../assets/antboxx-logo.jpeg';
import Contact from './Contact';

export default function Footer() {
  return <footer id="footer" className="footer">
    <div className="footer-content">
      <div className="footer-left">
        <div className="footer-logo"><img src={logo} alt="Antboxx" className="footer-logo-image"/><span className="footer-logo-text">Antboxx</span></div>
        <p className="footer-tagline">Email conversations, team follow-up, and optional local AI in one desktop workspace.</p>
      </div>
      <div className="footer-column"><h2 className="footer-column-title">Explore</h2><ul className="footer-links">
        <li><a href="#home">Home</a></li><li><a href="#features">Features</a></li><li><a href="#connections">Connections</a></li><li><a href="#pricing">Access and pricing</a></li><li><a href="#faq">FAQ and data handling</a></li>
      </ul></div>
      <Contact />
    </div>
    <div className="footer-bottom"><div className="footer-bottom-content"><p className="copyright">Copyright © {new Date().getFullYear()} Antboxx</p></div></div>
  </footer>;
}
