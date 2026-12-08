/* Admin - Create / Edit a service page project (Featured Projects grid) */
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { getProjectById, createProject, updateProject, uploadProjectImage } from '../../services/projectsService';
import { servicesList } from '../../data/servicesList';
import './Admin.css';

const emptyProject = {
  service: servicesList[0].slug,
  name: '',
  description: '',
  image: '',
  link: '',
  tags: [''],
  order: 0,
};

const ServiceProjectEditor = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();

  const [project, setProject] = useState({
    ...emptyProject,
    service: searchParams.get('service') || emptyProject.service,
  });
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [uploadingImage, setUploadingImage] = useState(false);

  useEffect(() => {
    if (!isEditing) return;
    (async () => {
      const data = await getProjectById(id);
      if (data) {
        setProject({
          ...emptyProject,
          ...data,
          tags: data.tags?.length ? data.tags : [''],
        });
      }
      setLoading(false);
    })();
  }, [id, isEditing]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProject((prev) => ({ ...prev, [name]: name === 'order' ? Number(value) : value }));
  };

  const handleTagChange = (index, value) => {
    setProject((prev) => {
      const next = [...prev.tags];
      next[index] = value;
      return { ...prev, tags: next };
    });
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadingImage(true);
    try {
      const url = await uploadProjectImage(file);
      setProject((prev) => ({ ...prev, image: url }));
    } catch (err) {
      setError(err.message || 'Failed to upload image.');
    } finally {
      setUploadingImage(false);
    }
  };

  const addTag = () => setProject((prev) => ({ ...prev, tags: [...prev.tags, ''] }));
  const removeTag = (index) => setProject((prev) => ({ ...prev, tags: prev.tags.filter((_, i) => i !== index) }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const payload = {
        ...project,
        tags: project.tags.map((t) => t.trim()).filter(Boolean),
      };

      if (isEditing) {
        await updateProject(id, payload);
      } else {
        await createProject(payload);
      }
      navigate('/admin/projects');
    } catch (err) {
      setError(err.message || 'Failed to save project.');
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
          <h1>{isEditing ? 'Edit Service Project' : 'New Service Project'}</h1>
          <p>Shows up in the "Featured Projects" grid on the selected service page.</p>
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
            <label htmlFor="service">Service Page *</label>
            <select id="service" name="service" value={project.service} onChange={handleChange} required>
              {servicesList.map((s) => (
                <option key={s.slug} value={s.slug}>{s.label}</option>
              ))}
            </select>
          </div>
          <div className="admin-form-group">
            <label htmlFor="order">Display Order</label>
            <input type="number" id="order" name="order" value={project.order} onChange={handleChange} placeholder="0" />
          </div>
        </div>

        <div className="admin-form-group">
          <label htmlFor="name">Project Name *</label>
          <input type="text" id="name" name="name" value={project.name} onChange={handleChange} required />
        </div>

        <div className="admin-form-group">
          <label htmlFor="description">Description *</label>
          <textarea id="description" name="description" rows="4" value={project.description} onChange={handleChange} required />
        </div>

        <div className="admin-form-group">
          <label htmlFor="imageUpload">Image</label>
          <input type="file" id="imageUpload" accept="image/*" onChange={handleImageUpload} />
          {uploadingImage && <span><i className="fas fa-spinner fa-spin"></i> Uploading...</span>}
          {project.image && <img src={project.image} alt="Project preview" className="admin-image-preview" />}
          <input
            type="url"
            id="image"
            name="image"
            value={project.image}
            onChange={handleChange}
            placeholder="https://... (or upload a file above)"
            required
            style={{ marginTop: '0.5rem' }}
          />
        </div>

        <div className="admin-form-group">
          <label htmlFor="link">Project Link (optional)</label>
          <input type="url" id="link" name="link" value={project.link} onChange={handleChange} placeholder="https://... (case study or live site)" />
        </div>

        <div className="admin-form-group">
          <label>Tags (technologies, deliverables, metrics, etc.)</label>
          {project.tags.map((tag, index) => (
            <div key={index} className="admin-array-field-item">
              <input
                type="text"
                value={tag}
                onChange={(e) => handleTagChange(index, e.target.value)}
                placeholder="e.g. React"
              />
              <button type="button" className="admin-array-remove-btn" onClick={() => removeTag(index)}>
                <i className="fas fa-times"></i>
              </button>
            </div>
          ))}
          <button type="button" className="admin-array-add-btn" onClick={addTag}>
            <i className="fas fa-plus"></i> Add tag
          </button>
        </div>

        <div className="admin-form-actions">
          <button type="submit" className="admin-btn" disabled={saving}>
            {saving ? <><i className="fas fa-spinner fa-spin"></i> Saving...</> : <><i className="fas fa-check"></i> {isEditing ? 'Save Changes' : 'Create Project'}</>}
          </button>
          <button type="button" className="admin-btn admin-btn--secondary" onClick={() => navigate('/admin/projects')}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default ServiceProjectEditor;
