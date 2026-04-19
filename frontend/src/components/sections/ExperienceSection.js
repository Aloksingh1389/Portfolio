import React from 'react';
import useFetch from '../../hooks/useFetch';
import { experienceAPI } from '../../services/api';
import './ExperienceSection.css';

const DEFAULT = [
  { _id:'1', type:'work', startDate:'June 2025', endDate:'December 2025', title:'Full-Stack Developer', company:'CubeAiSolutions Pvt. Ltd.', description:'Building production-ready MERN stack applications. Designing REST APIs, implementing firebase auth, and deploying to Vercel & Render.', skills:['React','Node.js','MongoDB'] },
  { _id:'2', type:'work', startDate:'2023', endDate:'2024', title:'Open Source Contributor', company:'GitHub', description:'Contributed to open-source JavaScript projects, improved documentation, and collaborated with global developers.', skills:['JavaScript','Git'] },
  { _id:'e1', type:'education', startDate:'June 2023', endDate:'May 2027', title:'B.Tech — Information Technology', company:'Anna University, Chennai', description:'Core coursework: Data Structures, Algorithms, DBMS, OS, Computer Networks, and Software Engineering.', skills:['DSA','DBMS','Networking'] },
  { _id:'e2', type:'education', startDate:'2021', endDate:'2023', title:'Higher Secondary (12th) — Science', company:'Bihar School Education Board', description:'Completed with strong foundation in Mathematics, Physics, and Chemistry.', skills:['Maths','Physics'] },
];

const Timeline = ({ items }) => (
  <div className="exp__timeline">
    {items.map(exp => (
      <div className="exp__item" key={exp._id}>
        <div className="exp__dot" />
        <div className="exp__period">{exp.startDate} — {exp.endDate}</div>
        <div className="exp__title">{exp.title}</div>
        <div className="exp__company">{exp.company}</div>
        <div className="exp__desc">{exp.description}</div>
        {exp.skills?.length > 0 && (
          <div className="exp__tags">
            {exp.skills.map(s => <span className="skills__tag" key={s}>{s}</span>)}
          </div>
        )}
      </div>
    ))}
  </div>
);

const ExperienceSection = () => {
  const { data, loading } = useFetch(experienceAPI.getAll);
  const all = (data && data.length) ? data : DEFAULT;
  const work = all.filter(e => e.type === 'work');
  const edu  = all.filter(e => e.type === 'education');

  return (
    <section className="experience section" id="experience" style={{ background:'var(--bg2)' }}>
      <div className="section-inner">
        <div className="section-label">Journey</div>
        <div className="divider" />
        <h2 className="section-title">Experience &amp; Education</h2>
        <p className="section-sub">My professional growth and academic background.</p>

        {loading ? (
          <div className="loading-spinner"><div className="spinner" /></div>
        ) : (
          <div className="exp__grid">
            <div>
              <h4 className="exp__col-title">Work &amp; Projects</h4>
              <Timeline items={work} />
            </div>
            <div>
              <h4 className="exp__col-title">Education</h4>
              <Timeline items={edu} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ExperienceSection;
