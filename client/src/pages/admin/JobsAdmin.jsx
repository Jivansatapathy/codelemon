/* Admin - Job Postings list, with activate/deactivate and delete */
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllJobs, deleteJob, updateJob, createJob } from '../../firebase/jobsService';
import { positions as sampleJobs } from '../../data/jobsData';
import './Admin.css';

const JobsAdmin = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);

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

  const handleSeed = async () => {
    if (!window.confirm(`Add ${sampleJobs.length} sample job postings? You can edit or delete them anytime.`)) return;
    setSeeding(true);
    try {
      for (const { id, ...job } of sampleJobs) {
        await createJob({ ...job, active: true });
      }
      await loadJobs();
    } catch (err) {
      window.alert(err.message || 'Failed to seed job postings.');
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1>Job Postings</h1>
          <p>Manage open positions shown on the Careers page.</p>
        </div>
        <div className="admin-page-header-actions">
          {jobs.length === 0 && (
            <button className="admin-btn admin-btn--secondary" onClick={handleSeed} disabled={seeding}>
              {seeding ? <><i className="fas fa-spinner fa-spin"></i> Seeding...</> : <><i className="fas fa-magic"></i> Seed Sample Jobs</>}
            </button>
          )}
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
          <p>No job postings yet. Create your first one, or seed {sampleJobs.length} sample openings to get started.</p>
          <button className="admin-btn" onClick={handleSeed} disabled={seeding} style={{ marginTop: '1rem' }}>
            {seeding ? <><i className="fas fa-spinner fa-spin"></i> Seeding...</> : <><i className="fas fa-magic"></i> Seed {sampleJobs.length} Sample Jobs</>}
          </button>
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
