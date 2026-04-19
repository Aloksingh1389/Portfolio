import React from 'react';
import useFetch from '../../hooks/useFetch';
import { skillsAPI } from '../../services/api';
import './SkillsSection.css';

const ICONS = { Frontend:'⚛', Backend:'⬡', Database:'◈', DevOps:'▲', Languages:'⊕', 'Soft Skills':'◎' };
const COLORS = { Frontend:'blue', Backend:'cyan', Database:'green', DevOps:'orange', Languages:'purple', 'Soft Skills':'red' };

const DEFAULT_SKILLS = {
  Frontend: [{name:'React.js',level:85},{name:'JavaScript',level:88},{name:'Tailwind CSS',level:80},{name:'HTML5/CSS3',level:90}],
  Backend: [{name:'Node.js',level:82},{name:'Express.js',level:80},{name:'REST APIs',level:85},{name:'JWT Auth',level:78}],
  Database: [{name:'MongoDB',level:78},{name:'Mongoose',level:80},{name:'SQL Basics',level:65}],
  DevOps: [{name:'Git & GitHub',level:85},{name:'Vercel',level:75},{name:'Render',level:70}],
};

const SkillsSection = () => {
  const { data, loading } = useFetch(skillsAPI.getAll);
  const skills = (data && Object.keys(data).length) ? data : DEFAULT_SKILLS;

  return (
    <section className="skills section" id="skills" style={{ background: 'var(--bg2)' }}>
      <div className="section-inner">
        <div className="section-label">Expertise</div>
        <div className="divider" />
        <h2 className="section-title">Skills &amp; Technologies</h2>
        <p className="section-sub">A full-stack skill set spanning frontend, backend, databases, and deployment.</p>

        {loading ? (
          <div className="loading-spinner"><div className="spinner" /></div>
        ) : (
          <div className="skills__grid">
            {Object.entries(skills).map(([category, items]) => (
              <div className="skills__card card" key={category}>
                <div className={`skills__icon skills__icon--${COLORS[category] || 'blue'}`}>
                  {ICONS[category] || '◎'}
                </div>
                <h3 className="skills__category">{category}</h3>
                <div className="skills__tags">
                  {(Array.isArray(items) ? items : []).map((s) => (
                    <span className="skills__tag" key={s.name || s}>{s.name || s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default SkillsSection;
