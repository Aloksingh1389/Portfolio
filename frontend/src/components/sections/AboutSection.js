import React from 'react';
import './AboutSection.css';

const TECH = ['React.js','Node.js','Express.js','MongoDB','JavaScript','TypeScript','REST APIs','JWT Auth','Git & GitHub','Tailwind CSS','Postman','Vercel'];

const AboutSection = () => (
  <section className="about section" id="about">
    <div className="section-inner">
      <div className="about__grid">
        <div>
          <div className="section-label">About Me</div>
          <div className="divider" />
          <h2 className="section-title">Passionate about<br />building things</h2>
          <p className="about__para">I'm a 3rd-year B.Tech IT student with a strong passion for full-stack web development. I build modern web applications using JavaScript, React, Node.js, and databases.</p>
          <p className="about__para">I focus on creating efficient, scalable, and user-friendly solutions. Passionate about solving real-world problems through technology and continuously improving my development skills.</p>
          <div className="about__info">
            {[
              ['Education',        'B.Tech / IT'],
              ['Location',         'Saran, Bihar, India'],
              ['Work Preference',  'Onsite'],
              ['Email',            'eralokhack@gmail.com'],
              ['LinkedIn',         'alok-kumar', 'https://www.linkedin.com/in/alok-kumar-5a48492bb/'],
              ['GitHub',           'Aloksingh1389', 'https://github.com/Aloksingh1389'],
            ].map(([label, val, href]) => (
              <div className="about__chip" key={label}>
                <div className="about__chip-label">{label}</div>
                <div className="about__chip-val">
                  {href ? <a href={href} target="_blank" rel="noreferrer">{val}</a> : val}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="about__right">
          <div className="card about__stack-card">
            <div className="section-label">Tech Stack</div>
            <p style={{ color:'var(--text2)', fontSize:'0.875rem', margin:'8px 0 0' }}>Technologies I work with daily</p>
            <div className="about__tech-stack">
              {TECH.map(t => <span className="about__tech-pill" key={t}>{t}</span>)}
            </div>
          </div>
          <div className="card about__links-card">
            <div className="section-label" style={{ marginBottom: 12 }}>Quick Links</div>
            <a href="https://github.com/Aloksingh1389" target="_blank" rel="noreferrer" className="btn btn-primary" style={{ width:'100%', justifyContent:'center', marginBottom:12, display:'flex' }}>GitHub Profile ↗</a>
            <a href="https://www.linkedin.com/in/alok-kumar-5a48492bb/" target="_blank" rel="noreferrer" className="btn btn-outline" style={{ width:'100%', justifyContent:'center', display:'flex' }}>LinkedIn ↗</a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
