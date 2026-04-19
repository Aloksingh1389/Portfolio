import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/layout/ProtectedRoute';

// Public Pages
import HomePage from './pages/HomePage';

// Admin Pages
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProjects from './pages/admin/AdminProjects';
import AdminSkills from './pages/admin/AdminSkills';
import AdminExperience from './pages/admin/AdminExperience';
import AdminCertificates from './pages/admin/AdminCertificates';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Toaster
          position="top-right"
          toastOptions={{
            style: { background: '#131c2e', color: '#f0f4ff', border: '1px solid #1e2d4a' },
            success: { iconTheme: { primary: '#10b981', secondary: '#131c2e' } },
            error: { iconTheme: { primary: '#ef4444', secondary: '#131c2e' } },
          }}
        />
        <Routes>
          {/* Public */}
          <Route path="/" element={<HomePage />} />

          {/* Admin Auth */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Admin Protected */}
          <Route path="/admin" element={<ProtectedRoute />}>
            <Route path="dashboard"    element={<AdminDashboard />} />
            <Route path="projects"     element={<AdminProjects />} />
            <Route path="skills"       element={<AdminSkills />} />
            <Route path="experience"   element={<AdminExperience />} />
            <Route path="certificates" element={<AdminCertificates />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
