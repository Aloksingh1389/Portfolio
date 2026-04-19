import React, { useState } from 'react';
import alokImage from '../../assets/alok.png';
import './HeroSection.css';

const HeroSection = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="hero" id="home">
      <div className="hero__bg-blob hero__bg-blob--1" />
      <div className="hero__bg-blob hero__bg-blob--2" />
      <div className="hero__inner">

        {/* ── Text ── */}
        <div className="hero__text">
          <div className="hero__badge fade-up">
            <span className="hero__badge-dot" />
            Open to Opportunities
          </div>
          <h1 className="hero__heading fade-up delay-1">
            <span className="hero__name">Alok Kumar</span>
            <span className="hero__role grad-text">Full-Stack Dev</span>
          </h1>
          <p className="hero__tagline fade-up delay-2">
            Full-Stack Developer building scalable, real-world web applications
            with React, Node.js &amp; MongoDB.
          </p>
          <div className="hero__actions fade-up delay-3">
            <button
              className="btn btn-primary"
              onClick={() =>
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              View My Work ↓
            </button>
            <a href="mailto:eralokhack@gmail.com" className="btn btn-outline">
              Let's Talk →
            </a>
          </div>
          <div className="hero__stats fade-up delay-4">
            {[
              { num: '3rd',  label: 'Year B.Tech' },
              { num: '5',  label: 'Projects Built' },
              { num: 'MERN', label: 'Stack Focus' },
            ].map(({ num, label }) => (
              <div className="hero__stat" key={label}>
                <div className="hero__stat-num grad-text">{num}</div>
                <div className="hero__stat-label">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Photo ── */}
        <div className="hero__photo-wrap fade-up delay-2">
          <div className="hero__photo-glow" />
          <div className="hero__photo-frame">
            {imgError ? (
              <div className="hero__photo-placeholder">
                <span>AK</span>
              </div>
            ) : (
              <img
                src={alokImage}
                alt="Alok Kumar"
                onError={() => setImgError(true)}
              />
            )}
          </div>
          <div className="hero__photo-tag">
            <span className="hero__available-dot" />
            Available for Onsite Roles
          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;
