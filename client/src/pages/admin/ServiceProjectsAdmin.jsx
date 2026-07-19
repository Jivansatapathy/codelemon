/* Admin - Service page "Featured Projects" list, filterable by service, with delete */
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllProjects, deleteProject, createProject } from '../../firebase/projectsService';
import { servicesList } from '../../data/servicesList';
import { serviceProjectsSeed } from '../../data/serviceProjectsSeed';
import './Admin.css';

const serviceLabel = (slug) => servicesList.find((s) => s.slug === slug)?.label || slug;

const ServiceProjectsAdmin = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [seeding, setSeeding] = useState(false);
  const [seedProgress, setSeedProgress] = useState(0);

  const loadProjects = async () => {
    setLoading(true);
    try {
      const data = await getAllProjects();
      setProjects(data);
    } catch {
      setProjects([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleDelete = async (project) => {
    if (!window.confirm(`Delete "${project.name}"? This cannot be undone.`)) return;
    await deleteProject(project.id);
    loadProjects();
  };

  const handleSeed = async () => {
    if (!window.confirm(`Add all ${serviceProjectsSeed.length} example projects (the ones currently shown on the service pages)? You can edit or delete any of them afterward.`)) return;
    setSeeding(true);
    setSeedProgress(0);
    try {
      for (const project of serviceProjectsSeed) {
        await createProject(project);
        setSeedProgress((n) => n + 1);
      }
      await loadProjects();
    } catch (err) {
      window.alert(err.message || 'Failed to seed projects.');
    } finally {
      setSeeding(false);
    }
  };

  const filtered = projects.filter((p) => filter === 'all' || p.service === filter);

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1>Service Projects</h1>
          <p>Manage the "Featured Projects" grid shown on each service page.</p>
        </div>
        <div className="admin-page-header-actions">
          {projects.length === 0 && (
            <button className="admin-btn admin-btn--secondary" onClick={handleSeed} disabled={seeding}>
              {seeding ? (
                <><i className="fas fa-spinner fa-spin"></i> Seeding {seedProgress}/{serviceProjectsSeed.length}...</>
              ) : (
                <><i className="fas fa-magic"></i> Seed Example Projects</>
              )}
            </button>
          )}
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="admin-filter-select">
            <option value="all">All Services</option>
            {servicesList.map((s) => (
              <option key={s.slug} value={s.slug}>{s.label}</option>
            ))}
          </select>
          <Link to="/admin/projects/new" className="admin-btn">
            <i className="fas fa-plus"></i> New Project
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="admin-loading"><i className="fas fa-spinner fa-spin"></i></div>
      ) : filtered.length === 0 && projects.length === 0 ? (
        <div className="admin-empty-state">
          <i className="fas fa-diagram-project"></i>
          <p>No service projects yet. Seed the {serviceProjectsSeed.length} examples currently shown on the service pages, or create your own from scratch.</p>
          <button className="admin-btn" onClick={handleSeed} disabled={seeding} style={{ marginTop: '1rem' }}>
            {seeding ? (
              <><i className="fas fa-spinner fa-spin"></i> Seeding {seedProgress}/{serviceProjectsSeed.length}...</>
            ) : (
              <><i className="fas fa-magic"></i> Seed Example Projects</>
            )}
          </button>
        </div>
      ) : filtered.length === 0 ? (
        <div className="admin-empty-state">
          <i className="fas fa-diagram-project"></i>
          <p>No projects for this service yet.</p>
        </div>
      ) : (
        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Service</th>
                <th>Link</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((project) => (
                <tr key={project.id}>
                  <td>
                    {project.image ? (
                      <img src={project.image} alt="" style={{ width: 56, height: 40, objectFit: 'cover', borderRadius: 6 }} />
                    ) : (
                      <span style={{ color: 'rgba(0,0,0,0.3)' }}>—</span>
                    )}
                  </td>
                  <td>{project.name}</td>
                  <td>{serviceLabel(project.service)}</td>
                  <td>
                    {project.link ? (
                      <a href={project.link} target="_blank" rel="noopener noreferrer">
                        <i className="fas fa-external-link-alt"></i>
                      </a>
                    ) : (
                      <span style={{ color: 'rgba(0,0,0,0.3)' }}>—</span>
                    )}
                  </td>
                  <td>
                    <div className="admin-table-actions">
                      <Link to={`/admin/projects/${project.id}/edit`} className="admin-icon-btn admin-icon-btn--edit">
                        <i className="fas fa-pen"></i>
                      </Link>
                      <button className="admin-icon-btn admin-icon-btn--delete" onClick={() => handleDelete(project)}>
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

export default ServiceProjectsAdmin;
