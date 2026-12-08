/* Admin - Blog Posts list, with publish/unpublish and delete */
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllPosts, deletePost, updatePost, createPost } from '../../services/blogService';
import { stripHtml, slugify } from '../../utils/blogBlocks';
import { blogPostsSeed } from '../../data/blogPostsSeed';
import './Admin.css';

const BlogAdmin = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);
  const [seedProgress, setSeedProgress] = useState(0);

  const loadPosts = async () => {
    setLoading(true);
    const data = await getAllPosts();
    setPosts(data);
    setLoading(false);
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const handleTogglePublished = async (post) => {
    await updatePost(post.id, { published: !post.published });
    loadPosts();
  };

  const handleDelete = async (post) => {
    if (!window.confirm(`Delete "${stripHtml(post.title)}"? This cannot be undone.`)) return;
    await deletePost(post.id);
    loadPosts();
  };

  const handleSeed = async () => {
    if (!window.confirm(`Add the ${blogPostsSeed.length} existing blog posts (currently only static fallback content)? You can edit or delete any of them afterward.`)) return;
    setSeeding(true);
    setSeedProgress(0);
    try {
      for (const post of blogPostsSeed) {
        await createPost({ ...post, slug: slugify(post.title) });
        setSeedProgress((n) => n + 1);
      }
      await loadPosts();
    } catch (err) {
      window.alert(err.message || 'Failed to seed blog posts.');
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1>Blog Posts</h1>
          <p>Manage articles shown on the public Blog page.</p>
        </div>
        <div className="admin-page-header-actions">
          {posts.length === 0 && (
            <button className="admin-btn admin-btn--secondary" onClick={handleSeed} disabled={seeding}>
              {seeding ? (
                <><i className="fas fa-spinner fa-spin"></i> Seeding {seedProgress}/{blogPostsSeed.length}...</>
              ) : (
                <><i className="fas fa-magic"></i> Seed Existing Blog Posts</>
              )}
            </button>
          )}
          <Link to="/admin/blog/new" className="admin-btn">
            <i className="fas fa-plus"></i> New Blog Post
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="admin-loading"><i className="fas fa-spinner fa-spin"></i></div>
      ) : posts.length === 0 ? (
        <div className="admin-empty-state">
          <i className="fas fa-newspaper"></i>
          <p>No blog posts yet. Seed the {blogPostsSeed.length} posts currently live on the site, or create your own from scratch.</p>
          <button className="admin-btn" onClick={handleSeed} disabled={seeding} style={{ marginTop: '1rem' }}>
            {seeding ? (
              <><i className="fas fa-spinner fa-spin"></i> Seeding {seedProgress}/{blogPostsSeed.length}...</>
            ) : (
              <><i className="fas fa-magic"></i> Seed Existing Blog Posts</>
            )}
          </button>
        </div>
      ) : (
        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>Category</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post.id}>
                  <td>{stripHtml(post.title)}</td>
                  <td>{stripHtml(post.author)}</td>
                  <td>{post.category}</td>
                  <td>
                    <button
                      className={`admin-status-badge admin-status-badge--${post.published ? 'published' : 'draft'}`}
                      style={{ border: 'none', cursor: 'pointer' }}
                      onClick={() => handleTogglePublished(post)}
                      title="Click to toggle"
                    >
                      {post.published ? 'Published' : 'Draft'}
                    </button>
                  </td>
                  <td>
                    <div className="admin-table-actions">
                      <Link to={`/admin/blog/${post.id}/edit`} className="admin-icon-btn admin-icon-btn--edit">
                        <i className="fas fa-pen"></i>
                      </Link>
                      <button className="admin-icon-btn admin-icon-btn--delete" onClick={() => handleDelete(post)}>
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

export default BlogAdmin;
