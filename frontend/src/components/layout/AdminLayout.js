import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import './AdminLayout.css';

const NAV_ITEMS = [
  { path: '/admin/dashboard',    label: 'Dashboard',    icon: '⊞' },
  { path: '/admin/projects',     label: 'Projects',     icon: '◈' },
  { path: '/admin/skills',       label: 'Skills',       icon: '⚡' },
  { path: '/admin/experience',   label: 'Experience',   icon: '◎' },
  { path: '/admin/certificates', label: 'Certificates', icon: '🏆' },
];

const AdminLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/admin/login');
  };

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? 'admin-sidebar--open' : ''}`}>
        <div className="admin-sidebar__logo">
          <span className="grad-text">AK.</span>
          <span className="admin-sidebar__title">Admin</span>
        </div>

        <nav className="admin-sidebar__nav">
          {NAV_ITEMS.map(({ path, label, icon }) => (
            <NavLink key={path} to={path} className={({ isActive }) =>
              `admin-sidebar__link ${isActive ? 'admin-sidebar__link--active' : ''}`}
              onClick={() => setSidebarOpen(false)}>
              <span className="admin-sidebar__icon">{icon}</span>
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="admin-sidebar__footer">
          <div className="admin-sidebar__user">
            <div className="admin-sidebar__avatar">
              {user?.name?.charAt(0) || 'A'}
            </div>
            <div>
              <p className="admin-sidebar__username">{user?.name}</p>
              <p className="admin-sidebar__role">Administrator</p>
            </div>
          </div>
          <button className="admin-sidebar__logout" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="admin-main">
        <header className="admin-topbar">
          <button className="admin-topbar__menu" onClick={() => setSidebarOpen(!sidebarOpen)}>
            ☰
          </button>
          <a href="/" target="_blank" rel="noreferrer" className="admin-topbar__view">
            View Portfolio ↗
          </a>
        </header>
        <main className="admin-content">{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;
