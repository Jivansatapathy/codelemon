/* Admin Layout - sidebar nav shell wrapping all authenticated admin pages */
import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useNoHeaderOffset } from '../../hooks/useNoHeaderOffset';
import './Admin.css';

const AdminLayout = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  useNoHeaderOffset();

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  return (
    <div className="admin-shell">
      <button className="admin-mobile-toggle" onClick={() => setSidebarOpen(!sidebarOpen)} aria-label="Toggle menu">
        <i className="fas fa-bars"></i>
      </button>

      <aside className={`admin-sidebar ${sidebarOpen ? 'admin-sidebar--open' : ''}`}>
        <div className="admin-sidebar-logo">
          <img src="/Image/codelemnotechlogo.png" alt="Code Lemon Tech" />
        </div>

        <nav className="admin-nav">
          <NavLink to="/admin" end className="admin-nav-link" onClick={() => setSidebarOpen(false)}>
            <i className="fas fa-th-large"></i>
            <span>Dashboard</span>
          </NavLink>
          <NavLink to="/admin/blog" className="admin-nav-link" onClick={() => setSidebarOpen(false)}>
            <i className="fas fa-newspaper"></i>
            <span>Blog Posts</span>
          </NavLink>
          <NavLink to="/admin/jobs" className="admin-nav-link" onClick={() => setSidebarOpen(false)}>
            <i className="fas fa-briefcase"></i>
            <span>Job Postings</span>
          </NavLink>
          <NavLink to="/admin/projects" className="admin-nav-link" onClick={() => setSidebarOpen(false)}>
            <i className="fas fa-diagram-project"></i>
            <span>Service Projects</span>
          </NavLink>
          <NavLink to="/admin/inquiries" className="admin-nav-link" onClick={() => setSidebarOpen(false)}>
            <i className="fas fa-inbox"></i>
            <span>Inquiries</span>
          </NavLink>
          <NavLink to="/admin/applications" className="admin-nav-link" onClick={() => setSidebarOpen(false)}>
            <i className="fas fa-user-tie"></i>
            <span>Job Applications</span>
          </NavLink>
        </nav>

        <div className="admin-sidebar-footer">
          <div className="admin-user-info">
            <i className="fas fa-user-circle"></i>
            <span>{currentUser?.email}</span>
          </div>
          <button className="admin-logout-btn" onClick={handleLogout}>
            <i className="fas fa-sign-out-alt"></i>
            <span>Log Out</span>
          </button>
          <NavLink to="/" className="admin-view-site-link">
            <i className="fas fa-external-link-alt"></i>
            <span>View Site</span>
          </NavLink>
        </div>
      </aside>

      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
