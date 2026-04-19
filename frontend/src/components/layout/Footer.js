import React from 'react';
import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="footer__inner">
      <div className="footer__logo">Alok Kumar</div>
      <p className="footer__sub">Full-Stack Developer · Saran, Bihar, India</p>
      <div className="footer__links">
        {['Home','About','Skills','Projects','Contact'].map(link => (
          <button key={link} className="footer__link"
            onClick={() => document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })}>
            {link}
          </button>
        ))}
      </div>
      <p className="footer__copy">© {new Date().getFullYear()} Alok Kumar. Built with MERN Stack.</p>
    </div>
  </footer>
);

export default Footer;
