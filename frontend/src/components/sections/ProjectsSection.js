import React from 'react';
import useFetch from '../../hooks/useFetch';
import { projectsAPI } from '../../services/api';
import './ProjectsSection.css';

const EMOJI = ['🛒','💬','📋','🌐','🔐','📊'];

const ProjectsSection = () => {
  const { data: projects, loading } = useFetch(projectsAPI.getAll);

  const DEFAULT = [
    { _id:'1', title:'E-Commerce Platform', description:'Full-stack e-commerce with cart, orders, JWT auth and admin panel.', techStack:['React','Node.js','MongoDB','Express','JWT'], githubUrl:'https://github.com/Aloksingh1389', status:'live', emoji:0 },
    { _id:'2', title:'Real-Time Chat App', description:'WebSocket-powered chat with rooms and authentication via Socket.io.', techStack:['React','Socket.io','Node.js','MongoDB'], githubUrl:'https://github.com/Aloksingh1389', status:'live', emoji:1 },
    { _id:'3', title:'Task Management System', description:'Productivity app with project boards, task CRUD, and team collaboration.', techStack:['React','Express','MongoDB','REST API'], githubUrl:'https://github.com/Aloksingh1389', status:'in-progress', emoji:2 },
    { _id:'4', title:'Dynamic Portfolio CMS', description:'This portfolio — full MERN app with admin dashboard and Cloudinary uploads.', techStack:['MERN','JWT','Cloudinary','Vercel'], githubUrl:'https://github.com/Aloksingh1389', status:'live', emoji:3 },
  ];

  const displayProjects = (projects && projects.length) ? projects : DEFAULT;

  return (
    <section className="projects section" id="projects">
      <div className="section-inner">
        <div className="section-label">Portfolio</div>
        <div className="divider" />
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-sub">Production-ready MERN stack applications built with scalability in mind.</p>

        {loading ? (
          <div className="loading-spinner"><div className="spinner" /></div>
        ) : (
          <div className="projects__grid">
            {displayProjects.map((p, i) => (
              <div className="projects__card" key={p._id}>
                <div className={`projects__thumb projects__thumb--${(i % 4) + 1}`}>
                  <span>{EMOJI[p.emoji ?? i % EMOJI.length]}</span>
                  <span className="projects__thumb-label">MERN Stack</span>
                </div>
                <div className="projects__body">
                  <span className={`badge projects__status ${p.status === 'live' ? 'badge-green' : p.status === 'in-progress' ? 'badge-amber' : ''}`}>
                    {p.status === 'in-progress' ? 'In Progress' : p.status === 'live' ? 'Live' : p.status}
                  </span>
                  <h3 className="projects__title">{p.title}</h3>
                  <p className="projects__desc">{p.description}</p>
                  <div className="projects__techs">
                    {(p.techStack || []).map(t => <span className="projects__tech" key={t}>{t}</span>)}
                  </div>
                  <div className="projects__links">
                    {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer" className="projects__link">GitHub ↗</a>}
                    {p.liveUrl   && <a href={p.liveUrl}   target="_blank" rel="noreferrer" className="projects__link">Live Demo ↗</a>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
