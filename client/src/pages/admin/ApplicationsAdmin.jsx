/* Admin - Job applications inbox, with resume download links */
import React, { useEffect, useState } from 'react';
import { getJobApplications, markApplicationRead, deleteJobApplication } from '../../firebase/inquiriesService';
import './Admin.css';

const formatDate = (item) => {
  const seconds = item.createdAt?.seconds;
  if (!seconds) return '';
  return new Date(seconds * 1000).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' });
};

const ApplicationsAdmin = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const data = await getJobApplications();
      setApplications(data);
    } catch {
      setApplications([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const handleExpand = async (item) => {
    setExpanded(expanded === item.id ? null : item.id);
    if (!item.read) {
      await markApplicationRead(item.id, true);
      setApplications((prev) => prev.map((a) => (a.id === item.id ? { ...a, read: true } : a)));
    }
  };

  const handleDelete = async (item, e) => {
    e.stopPropagation();
    if (!window.confirm('Delete this application? This cannot be undone.')) return;
    await deleteJobApplication(item.id);
    load();
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1>Job Applications</h1>
          <p>Applications submitted through the Careers page.</p>
        </div>
      </div>

      {loading ? (
        <div className="admin-loading"><i className="fas fa-spinner fa-spin"></i></div>
      ) : applications.length === 0 ? (
        <div className="admin-empty-state">
          <i className="fas fa-user-tie"></i>
          <p>No applications yet.</p>
        </div>
      ) : (
        <div className="admin-inbox">
          {applications.map((item) => (
            <div key={item.id} className={`admin-inbox-item ${!item.read ? 'admin-inbox-item--unread' : ''}`}>
              <div className="admin-inbox-row" onClick={() => handleExpand(item)}>
                <div className="admin-inbox-main">
                  <span className="admin-inbox-name">{item.name}</span>
                  <span className="admin-inbox-subject">{item.position}</span>
                </div>
                <div className="admin-inbox-meta">
                  {item.resumeUrl && (
                    <a
                      href={item.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="admin-icon-btn admin-icon-btn--edit"
                      onClick={(e) => e.stopPropagation()}
                      title="Download resume"
                    >
                      <i className="fas fa-file-download"></i>
                    </a>
                  )}
                  <span>{formatDate(item)}</span>
                  <button className="admin-icon-btn admin-icon-btn--delete" onClick={(e) => handleDelete(item, e)}>
                    <i className="fas fa-trash"></i>
                  </button>
                </div>
              </div>
              {expanded === item.id && (
                <div className="admin-inbox-details">
                  <p><strong>Email:</strong> <a href={`mailto:${item.email}`}>{item.email}</a></p>
                  {item.phone && <p><strong>Phone:</strong> {item.phone}</p>}
                  <p><strong>Position:</strong> {item.position}</p>
                  {item.resumeUrl ? (
                    <p>
                      <strong>Resume:</strong>{' '}
                      <a href={item.resumeUrl} target="_blank" rel="noopener noreferrer">Download resume</a>
                    </p>
                  ) : (
                    <p><strong>Resume:</strong> Not attached</p>
                  )}
                  {item.coverLetter && (
                    <>
                      <p><strong>Cover Letter:</strong></p>
                      <p className="admin-inbox-message">{item.coverLetter}</p>
                    </>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ApplicationsAdmin;
