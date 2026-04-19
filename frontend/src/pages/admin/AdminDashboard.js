import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import useFetch from '../../hooks/useFetch';
import { projectsAPI, skillsAPI, experienceAPI, certificatesAPI } from '../../services/api';
import './AdminDashboard.css';

const StatCard = ({ label, count, icon, to, color }) => (
  <Link to={to} className="dash-stat" style={{ '--stat-color': color }}>
    <div className="dash-stat__icon">{icon}</div>
    <div className="dash-stat__count">{count ?? '—'}</div>
    <div className="dash-stat__label">{label}</div>
  </Link>
);

const AdminDashboard = () => {
  const { user } = useAuth();
  const { data: projects }    = useFetch(projectsAPI.getAll);
  const { data: skills }      = useFetch(skillsAPI.getAll);
  const { data: experience }  = useFetch(experienceAPI.getAll);
  const { data: certificates }= useFetch(certificatesAPI.getAll);

  const skillCount = skills ? Object.values(skills).flat().length : null;

  const QUICK_LINKS = [
    { to: '/admin/projects',     icon: '◈', label: 'Add Project',     color: '#3b82f6' },
    { to: '/admin/skills',       icon: '⚡', label: 'Add Skill',       color: '#06b6d4' },
    { to: '/admin/experience',   icon: '◎', label: 'Add Experience',   color: '#8b5cf6' },
    { to: '/admin/certificates', icon: '🏆', label: 'Add Certificate', color: '#10b981' },
  ];

  return (
    <div className="dashboard">
      <div className="dashboard__header">
        <div>
          <h1 className="dashboard__title">Dashboard</h1>
          <p className="dashboard__sub">Welcome back, <span className="grad-text">{user?.name}</span> 👋</p>
        </div>
        <a href="/" target="_blank" rel="noreferrer" className="btn btn-outline">View Portfolio ↗</a>
      </div>

      {/* Stats */}
      <div className="dash-stats">
        <StatCard label="Projects"     count={projects?.length}    icon="◈" to="/admin/projects"     color="#3b82f6" />
        <StatCard label="Skills"       count={skillCount}          icon="⚡" to="/admin/skills"       color="#06b6d4" />
        <StatCard label="Experiences"  count={experience?.length}  icon="◎" to="/admin/experience"   color="#8b5cf6" />
        <StatCard label="Certificates" count={certificates?.length}icon="🏆" to="/admin/certificates" color="#10b981" />
      </div>

      {/* Quick Actions */}
      <div className="dashboard__section">
        <h3 className="dashboard__section-title">Quick Actions</h3>
        <div className="dash-quick">
          {QUICK_LINKS.map(q => (
            <Link to={q.to} className="dash-quick__card card" key={q.label}>
              <span className="dash-quick__icon" style={{ color: q.color }}>{q.icon}</span>
              <span className="dash-quick__label">{q.label}</span>
              <span className="dash-quick__arrow">→</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Projects */}
      <div className="dashboard__section">
        <h3 className="dashboard__section-title">Recent Projects</h3>
        {projects?.length ? (
          <div className="dash-table">
            <table>
              <thead>
                <tr><th>Title</th><th>Status</th><th>Tech Stack</th></tr>
              </thead>
              <tbody>
                {projects.slice(0,5).map(p => (
                  <tr key={p._id}>
                    <td>{p.title}</td>
                    <td><span className={`badge ${p.status==='live'?'badge-green':'badge-amber'}`}>{p.status}</span></td>
                    <td className="dash-table__tech">{p.techStack?.slice(0,3).join(', ')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p style={{ color:'var(--text3)', fontSize:'0.9rem' }}>No projects yet. <Link to="/admin/projects" style={{ color:'var(--accent)' }}>Add one →</Link></p>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
