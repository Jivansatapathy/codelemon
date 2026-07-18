/* Admin - Job Postings list, with activate/deactivate and delete */
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllJobs, deleteJob, updateJob } from '../../firebase/jobsService';
import './Admin.css';

const JobsAdmin = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadJobs = async () => {
    setLoading(true);
    const data = await getAllJobs();
    setJobs(data);
    setLoading(false);
  };

  useEffect(() => {
    loadJobs();
  }, []);

  const handleToggleActive = async (job) => {
    await updateJob(job.id, { active: !job.active });
    loadJobs();
  };

  const handleDelete = async (job) => {
    if (!window.confirm(`Delete "${job.title}"? This cannot be undone.`)) return;
    await deleteJob(job.id);
    loadJobs();
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1>Job Postings</h1>
          <p>Manage open positions shown on the Careers page.</p>
        </div>
        <div className="admin-page-header-actions">
          <Link to="/admin/jobs/new" className="admin-btn">
            <i className="fas fa-plus"></i> New Job Posting
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="admin-loading"><i className="fas fa-spinner fa-spin"></i></div>
      ) : jobs.length === 0 ? (
        <div className="admin-empty-state">
          <i className="fas fa-briefcase"></i>
          <p>No job postings yet. Create your first one.</p>
        </div>
      ) : (
        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Department</th>
                <th>Location</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job) => (
                <tr key={job.id}>
                  <td>{job.title}</td>
                  <td>{job.department}</td>
                  <td>{job.location}</td>
                  <td>
                    <button
                      className={`admin-status-badge admin-status-badge--${job.active ? 'active' : 'inactive'}`}
                      style={{ border: 'none', cursor: 'pointer' }}
                      onClick={() => handleToggleActive(job)}
                      title="Click to toggle"
                    >
                      {job.active ? 'Active' : 'Inactive'}
                    </button>
                  </td>
                  <td>
                    <div className="admin-table-actions">
                      <Link to={`/admin/jobs/${job.id}/edit`} className="admin-icon-btn admin-icon-btn--edit">
                        <i className="fas fa-pen"></i>
                      </Link>
                      <button className="admin-icon-btn admin-icon-btn--delete" onClick={() => handleDelete(job)}>
                        <i className="fas fa-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default JobsAdmin;
