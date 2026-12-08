/* Admin - Create / Edit a job posting */
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getJobById, createJob, updateJob } from '../../services/jobsService';
import './Admin.css';

const emptyJob = {
  title: '',
  department: '',
  type: 'Full-time',
  location: '',
  experience: '',
  description: '',
  requirements: [''],
  skills: [''],
  active: true,
};

const JobEditor = () => {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();

  const [job, setJob] = useState(emptyJob);
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isEditing) return;
    (async () => {
      const data = await getJobById(id);
      if (data) {
        setJob({
          ...emptyJob,
          ...data,
          requirements: data.requirements?.length ? data.requirements : [''],
          skills: data.skills?.length ? data.skills : [''],
        });
      }
      setLoading(false);
    })();
  }, [id, isEditing]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setJob((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleArrayChange = (field, index, value) => {
    setJob((prev) => {
      const next = [...prev[field]];
      next[index] = value;
      return { ...prev, [field]: next };
    });
  };

  const addArrayItem = (field) => {
    setJob((prev) => ({ ...prev, [field]: [...prev[field], ''] }));
  };

  const removeArrayItem = (field, index) => {
    setJob((prev) => ({ ...prev, [field]: prev[field].filter((_, i) => i !== index) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const payload = {
        ...job,
        requirements: job.requirements.map((r) => r.trim()).filter(Boolean),
        skills: job.skills.map((s) => s.trim()).filter(Boolean),
      };

      if (isEditing) {
        await updateJob(id, payload);
      } else {
        await createJob(payload);
      }
      navigate('/admin/jobs');
    } catch (err) {
      setError(err.message || 'Failed to save job posting.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="admin-loading"><i className="fas fa-spinner fa-spin"></i></div>;
  }

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1>{isEditing ? 'Edit Job Posting' : 'New Job Posting'}</h1>
          <p>Fields shown here match what appears on the public Careers page.</p>
        </div>
      </div>

      {error && (
        <div className="admin-login-error" style={{ maxWidth: 900 }}>
          <i className="fas fa-exclamation-circle"></i>
          <span>{error}</span>
        </div>
      )}

      <form className="admin-editor-form" onSubmit={handleSubmit}>
        <div className="admin-form-row">
          <div className="admin-form-group">
            <label htmlFor="title">Job Title *</label>
            <input type="text" id="title" name="title" value={job.title} onChange={handleChange} required />
          </div>
          <div className="admin-form-group">
            <label htmlFor="department">Department *</label>
            <input type="text" id="department" name="department" value={job.department} onChange={handleChange} required />
          </div>
        </div>

        <div className="admin-form-row">
          <div className="admin-form-group">
            <label htmlFor="type">Employment Type *</label>
            <select id="type" name="type" value={job.type} onChange={handleChange} required>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
              <option value="Internship">Internship</option>
            </select>
          </div>
          <div className="admin-form-group">
            <label htmlFor="location">Location *</label>
            <input type="text" id="location" name="location" value={job.location} onChange={handleChange} placeholder="Remote / Kolkata" required />
          </div>
        </div>

        <div className="admin-form-group">
          <label htmlFor="experience">Experience Required *</label>
          <input type="text" id="experience" name="experience" value={job.experience} onChange={handleChange} placeholder="3+ years" required />
        </div>

        <div className="admin-form-group">
          <label htmlFor="description">Description *</label>
          <textarea id="description" name="description" rows="4" value={job.description} onChange={handleChange} required />
        </div>

        <div className="admin-form-group">
          <label>Requirements</label>
          {job.requirements.map((req, index) => (
            <div key={index} className="admin-array-field-item">
              <input
                type="text"
                value={req}
                onChange={(e) => handleArrayChange('requirements', index, e.target.value)}
                placeholder="e.g. 3+ years of relevant experience"
              />
              <button type="button" className="admin-array-remove-btn" onClick={() => removeArrayItem('requirements', index)}>
                <i className="fas fa-times"></i>
              </button>
            </div>
          ))}
          <button type="button" className="admin-array-add-btn" onClick={() => addArrayItem('requirements')}>
            <i className="fas fa-plus"></i> Add requirement
          </button>
        </div>

        <div className="admin-form-group">
          <label>Skills</label>
          {job.skills.map((skill, index) => (
            <div key={index} className="admin-array-field-item">
              <input
                type="text"
                value={skill}
                onChange={(e) => handleArrayChange('skills', index, e.target.value)}
                placeholder="e.g. React"
              />
              <button type="button" className="admin-array-remove-btn" onClick={() => removeArrayItem('skills', index)}>
                <i className="fas fa-times"></i>
              </button>
            </div>
          ))}
          <button type="button" className="admin-array-add-btn" onClick={() => addArrayItem('skills')}>
            <i className="fas fa-plus"></i> Add skill
          </button>
        </div>

        <div className="admin-checkbox-group">
          <input type="checkbox" id="active" name="active" checked={job.active} onChange={handleChange} />
          <label htmlFor="active" style={{ marginBottom: 0 }}>Active (visible on Careers page)</label>
        </div>

        <div className="admin-form-actions">
          <button type="submit" className="admin-btn" disabled={saving}>
            {saving ? <><i className="fas fa-spinner fa-spin"></i> Saving...</> : <><i className="fas fa-check"></i> {isEditing ? 'Save Changes' : 'Create Job Posting'}</>}
          </button>
          <button type="button" className="admin-btn admin-btn--secondary" onClick={() => navigate('/admin/jobs')}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default JobEditor;
