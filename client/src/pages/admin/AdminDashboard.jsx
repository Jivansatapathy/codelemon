/* Admin Dashboard - overview landing page after login */
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllPosts } from '../../services/blogService';
import { getAllJobs } from '../../services/jobsService';
import { getInquiries, getJobApplications } from '../../services/inquiriesService';
import { getAllProjects } from '../../services/projectsService';
import './Admin.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    posts: 0, published: 0, jobs: 0, activeJobs: 0,
    unreadInquiries: 0, unreadApplications: 0, serviceProjects: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const [posts, jobs, inquiries, applications, projects] = await Promise.all([
          getAllPosts(), getAllJobs(), getInquiries(), getJobApplications(), getAllProjects(),
        ]);
        setStats({
          posts: posts.length,
          published: posts.filter((p) => p.published).length,
          jobs: jobs.length,
          activeJobs: jobs.filter((j) => j.active).length,
          unreadInquiries: inquiries.filter((i) => !i.read).length,
          unreadApplications: applications.filter((a) => !a.read).length,
          serviceProjects: projects.length,
        });
      } catch (err) {
        console.error('Failed to load dashboard stats', err);
      } finally {
        setLoading(false);
      }
    };
    loadStats();
  }, []);

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1>Dashboard</h1>
        <p>Overview of your blog, job postings, and incoming messages.</p>
      </div>

      {loading ? (
        <div className="admin-loading"><i className="fas fa-spinner fa-spin"></i></div>
      ) : (
        <div className="admin-stats-grid">
          <Link to="/admin/inquiries" className="admin-stat-card">
            <div className="admin-stat-icon admin-stat-icon--blue"><i className="fas fa-inbox"></i></div>
            <div>
              <div className="admin-stat-number">{stats.unreadInquiries}</div>
              <div className="admin-stat-label">Unread Inquiries</div>
            </div>
          </Link>
          <Link to="/admin/applications" className="admin-stat-card">
            <div className="admin-stat-icon admin-stat-icon--amber"><i className="fas fa-user-tie"></i></div>
            <div>
              <div className="admin-stat-number">{stats.unreadApplications}</div>
              <div className="admin-stat-label">New Job Applications</div>
            </div>
          </Link>
          <Link to="/admin/blog" className="admin-stat-card">
            <div className="admin-stat-icon admin-stat-icon--blue"><i className="fas fa-newspaper"></i></div>
            <div>
              <div className="admin-stat-number">{stats.posts}</div>
              <div className="admin-stat-label">Total Blog Posts</div>
            </div>
          </Link>
          <Link to="/admin/blog" className="admin-stat-card">
            <div className="admin-stat-icon admin-stat-icon--green"><i className="fas fa-check-circle"></i></div>
            <div>
              <div className="admin-stat-number">{stats.published}</div>
              <div className="admin-stat-label">Published Posts</div>
            </div>
          </Link>
          <Link to="/admin/jobs" className="admin-stat-card">
            <div className="admin-stat-icon admin-stat-icon--amber"><i className="fas fa-briefcase"></i></div>
            <div>
              <div className="admin-stat-number">{stats.jobs}</div>
              <div className="admin-stat-label">Total Job Postings</div>
            </div>
          </Link>
          <Link to="/admin/jobs" className="admin-stat-card">
            <div className="admin-stat-icon admin-stat-icon--green"><i className="fas fa-bullhorn"></i></div>
            <div>
              <div className="admin-stat-number">{stats.activeJobs}</div>
              <div className="admin-stat-label">Active Job Postings</div>
            </div>
          </Link>
          <Link to="/admin/projects" className="admin-stat-card">
            <div className="admin-stat-icon admin-stat-icon--blue"><i className="fas fa-diagram-project"></i></div>
            <div>
              <div className="admin-stat-number">{stats.serviceProjects}</div>
              <div className="admin-stat-label">Service Page Projects</div>
            </div>
          </Link>
        </div>
      )}

      <div className="admin-quick-actions">
        <Link to="/admin/blog/new" className="admin-quick-action-btn">
          <i className="fas fa-plus"></i> New Blog Post
        </Link>
        <Link to="/admin/jobs/new" className="admin-quick-action-btn admin-quick-action-btn--secondary">
          <i className="fas fa-plus"></i> New Job Posting
        </Link>
        <Link to="/admin/projects/new" className="admin-quick-action-btn admin-quick-action-btn--secondary">
          <i className="fas fa-plus"></i> New Service Project
        </Link>
      </div>
    </div>
  );
};

export default AdminDashboard;
