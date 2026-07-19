/* Admin - Blog Posts list, with publish/unpublish and delete */
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllPosts, deletePost, updatePost } from '../../firebase/blogService';
import { stripHtml } from '../../utils/blogBlocks';
import './Admin.css';

const BlogAdmin = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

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

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1>Blog Posts</h1>
          <p>Manage articles shown on the public Blog page.</p>
        </div>
        <div className="admin-page-header-actions">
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
          <p>No blog posts yet. Create your first one.</p>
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
