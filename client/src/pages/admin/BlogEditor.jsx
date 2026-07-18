/* Admin - Create / Edit a blog post, with CKEditor rich text body + Firebase Storage image upload */
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { getPostById, createPost, updatePost, uploadBlogImage } from '../../firebase/blogService';
import './Admin.css';

/* CKEditor upload adapter that stores images in Firebase Storage and returns their download URL */
class FirebaseUploadAdapter {
  constructor(loader) {
    this.loader = loader;
  }

  async upload() {
    const file = await this.loader.file;
    const url = await uploadBlogImage(file);
    return { default: url };
  }

  abort() {
    // no-op: uploadBytes doesn't expose a cancel handle
  }
}

function FirebaseUploadAdapterPlugin(editor) {
  editor.plugins.get('FileRepository').createUploadAdapter = (loader) => new FirebaseUploadAdapter(loader);
}

const emptyPost = {
  title: '',
  author: '',
  category: '',
  readTime: '',
  excerpt: '',
  image: '',
  content: '',
  published: false,
};

const BlogEditor = () => {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();

  const [post, setPost] = useState(emptyPost);
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [uploadingCover, setUploadingCover] = useState(false);

  useEffect(() => {
    if (!isEditing) return;
    (async () => {
      const data = await getPostById(id);
      if (data) {
        setPost({ ...emptyPost, ...data });
      }
      setLoading(false);
    })();
  }, [id, isEditing]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setPost((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleCoverImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadingCover(true);
    try {
      const url = await uploadBlogImage(file);
      setPost((prev) => ({ ...prev, image: url }));
    } catch (err) {
      setError('Failed to upload cover image.');
    } finally {
      setUploadingCover(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      if (isEditing) {
        await updatePost(id, post);
      } else {
        await createPost(post);
      }
      navigate('/admin/blog');
    } catch (err) {
      setError(err.message || 'Failed to save blog post.');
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
          <h1>{isEditing ? 'Edit Blog Post' : 'New Blog Post'}</h1>
          <p>Headings you add in the content below automatically build the post's table of contents.</p>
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
            <label htmlFor="title">Title *</label>
            <input type="text" id="title" name="title" value={post.title} onChange={handleChange} required />
          </div>
          <div className="admin-form-group">
            <label htmlFor="author">Author *</label>
            <input type="text" id="author" name="author" value={post.author} onChange={handleChange} required />
          </div>
        </div>

        <div className="admin-form-row">
          <div className="admin-form-group">
            <label htmlFor="category">Category *</label>
            <input type="text" id="category" name="category" value={post.category} onChange={handleChange} placeholder="e.g. SEO, Web Development" required />
          </div>
          <div className="admin-form-group">
            <label htmlFor="readTime">Read Time</label>
            <input type="text" id="readTime" name="readTime" value={post.readTime} onChange={handleChange} placeholder="e.g. 6 min read" />
          </div>
        </div>

        <div className="admin-form-group">
          <label htmlFor="excerpt">Excerpt *</label>
          <textarea id="excerpt" name="excerpt" rows="3" value={post.excerpt} onChange={handleChange} required placeholder="Short summary shown on the blog list page" />
        </div>

        <div className="admin-form-group">
          <label htmlFor="coverImage">Cover Image</label>
          <input type="file" id="coverImage" accept="image/*" onChange={handleCoverImageUpload} />
          {uploadingCover && <span><i className="fas fa-spinner fa-spin"></i> Uploading...</span>}
          {post.image && <img src={post.image} alt="Cover preview" className="admin-image-preview" />}
        </div>

        <div className="admin-form-group">
          <label>Content *</label>
          <CKEditor
            editor={ClassicEditor}
            data={post.content}
            config={{
              extraPlugins: [FirebaseUploadAdapterPlugin],
            }}
            onChange={(event, editor) => {
              const data = editor.getData();
              setPost((prev) => ({ ...prev, content: data }));
            }}
          />
        </div>

        <div className="admin-checkbox-group">
          <input type="checkbox" id="published" name="published" checked={post.published} onChange={handleChange} />
          <label htmlFor="published" style={{ marginBottom: 0 }}>Published (visible on public Blog page)</label>
        </div>

        <div className="admin-form-actions">
          <button type="submit" className="admin-btn" disabled={saving}>
            {saving ? <><i className="fas fa-spinner fa-spin"></i> Saving...</> : <><i className="fas fa-check"></i> {isEditing ? 'Save Changes' : 'Create Post'}</>}
          </button>
          <button type="button" className="admin-btn admin-btn--secondary" onClick={() => navigate('/admin/blog')}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default BlogEditor;
