/* Admin - Contact & Investor inquiries inbox */
import React, { useEffect, useState } from 'react';
import { getInquiries, markInquiryRead, deleteInquiry } from '../../firebase/inquiriesService';
import './Admin.css';

const formatDate = (item) => {
  const seconds = item.createdAt?.seconds;
  if (!seconds) return '';
  return new Date(seconds * 1000).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' });
};

const InquiriesAdmin = () => {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);
  const [filter, setFilter] = useState('all');

  const load = async () => {
    setLoading(true);
    try {
      const data = await getInquiries();
      setInquiries(data);
    } catch {
      setInquiries([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const handleExpand = async (item) => {
    setExpanded(expanded === item.id ? null : item.id);
    if (!item.read) {
      await markInquiryRead(item.id, true);
      setInquiries((prev) => prev.map((i) => (i.id === item.id ? { ...i, read: true } : i)));
    }
  };

  const handleDelete = async (item, e) => {
    e.stopPropagation();
    if (!window.confirm('Delete this inquiry? This cannot be undone.')) return;
    await deleteInquiry(item.id);
    load();
  };

  const filtered = inquiries.filter((i) => filter === 'all' || i.type === filter);

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1>Inquiries</h1>
          <p>Contact form and investor inquiry submissions.</p>
        </div>
        <div className="admin-page-header-actions">
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="admin-filter-select">
            <option value="all">All</option>
            <option value="contact">Contact Form</option>
            <option value="investor">Investor Inquiries</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="admin-loading"><i className="fas fa-spinner fa-spin"></i></div>
      ) : filtered.length === 0 ? (
        <div className="admin-empty-state">
          <i className="fas fa-inbox"></i>
          <p>No inquiries yet.</p>
        </div>
      ) : (
        <div className="admin-inbox">
          {filtered.map((item) => (
            <div key={item.id} className={`admin-inbox-item ${!item.read ? 'admin-inbox-item--unread' : ''}`}>
              <div className="admin-inbox-row" onClick={() => handleExpand(item)}>
                <div className="admin-inbox-main">
                  <span className={`admin-status-badge admin-status-badge--${item.type === 'investor' ? 'active' : 'published'}`}>
                    {item.type === 'investor' ? 'Investor' : 'Contact'}
                  </span>
                  <span className="admin-inbox-name">{item.name}</span>
                  <span className="admin-inbox-subject">{item.subject || 'General Inquiry'}</span>
                </div>
                <div className="admin-inbox-meta">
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
                  {item.company && <p><strong>Company:</strong> {item.company}</p>}
                  {item.investmentAmount && <p><strong>Investment Amount:</strong> {item.investmentAmount}</p>}
                  <p><strong>Message:</strong></p>
                  <p className="admin-inbox-message">{item.message}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default InquiriesAdmin;
