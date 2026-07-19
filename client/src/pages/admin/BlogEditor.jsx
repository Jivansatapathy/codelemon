/* Admin - Create / Edit a blog post: structured content-block builder (Heading,
   Paragraph, Image, List, Video, Link, Image Slideshow) with a live preview,
   SEO fields, FAQ accordion, and Firebase Storage image upload. Title,
   Subtitle, Excerpt, Author, and Paragraph blocks all use CKEditor for rich
   inline formatting (bold/italic/underline/links/lists/quote); everywhere
   else that needs the plain text (page <title>, meta tags, list cards, admin
   tables) strips the HTML back out via stripHtml(). */
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { getPostById, createPost, updatePost, uploadBlogImage } from '../../firebase/blogService';
import { blogCategories } from '../../data/blogCategories';
import { createBlock, blockTypeLabels, slugify, stripHtml } from '../../utils/blogBlocks';
import BlogContentBlocks from '../../components/BlogContentBlocks';
import './Admin.css';

/* Shared config for the short, single-field CKEditor instances (Title, Subtitle,
   Excerpt, Author) - same toolbar for all of them, no image/table/media upload. */
const inlineEditorConfig = {
  toolbar: ['undo', 'redo', '|', 'bold', 'italic', 'underline', 'link', '|', 'bulletedList', 'numberedList', 'blockQuote'],
};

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

const todayISO = () => new Date().toISOString().slice(0, 10);

const emptyPost = {
  title: '',
  subtitle: '',
  excerpt: '',
  metaTitle: '',
  metaDescription: '',
  contentBlocks: [],
  faqs: [],
  author: '',
  authorImage: '',
  category: blogCategories[0],
  image: '',
  imageFit: 'fill',
  date: todayISO(),
  slug: '',
  featured: false,
  published: false,
};

const BLOCK_TYPES = ['heading', 'paragraph', 'image', 'list', 'video', 'link', 'slideshow'];

const BlogEditor = () => {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();

  const [post, setPost] = useState(emptyPost);
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingAuthorImage, setUploadingAuthorImage] = useState(false);
  const [uploadingBlockImage, setUploadingBlockImage] = useState(null);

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

  const handleAuthorImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadingAuthorImage(true);
    try {
      const url = await uploadBlogImage(file);
      setPost((prev) => ({ ...prev, authorImage: url }));
    } catch (err) {
      setError('Failed to upload author image.');
    } finally {
      setUploadingAuthorImage(false);
    }
  };

  /* --- Content blocks --- */

  const addBlock = (type) => {
    setPost((prev) => ({ ...prev, contentBlocks: [...prev.contentBlocks, createBlock(type)] }));
  };

  const updateBlock = (blockId, patch) => {
    setPost((prev) => ({
      ...prev,
      contentBlocks: prev.contentBlocks.map((b) => (b.id === blockId ? { ...b, ...patch } : b)),
    }));
  };

  const removeBlock = (blockId) => {
    setPost((prev) => ({ ...prev, contentBlocks: prev.contentBlocks.filter((b) => b.id !== blockId) }));
  };

  const moveBlock = (blockId, direction) => {
    setPost((prev) => {
      const blocks = [...prev.contentBlocks];
      const index = blocks.findIndex((b) => b.id === blockId);
      const targetIndex = index + direction;
      if (targetIndex < 0 || targetIndex >= blocks.length) return prev;
      [blocks[index], blocks[targetIndex]] = [blocks[targetIndex], blocks[index]];
      return { ...prev, contentBlocks: blocks };
    });
  };

  const updateListItem = (blockId, itemIndex, value) => {
    setPost((prev) => ({
      ...prev,
      contentBlocks: prev.contentBlocks.map((b) => {
        if (b.id !== blockId) return b;
        const items = [...b.items];
        items[itemIndex] = value;
        return { ...b, items };
      }),
    }));
  };

  const addListItem = (blockId) => {
    setPost((prev) => ({
      ...prev,
      contentBlocks: prev.contentBlocks.map((b) => (b.id === blockId ? { ...b, items: [...b.items, ''] } : b)),
    }));
  };

  const removeListItem = (blockId, itemIndex) => {
    setPost((prev) => ({
      ...prev,
      contentBlocks: prev.contentBlocks.map((b) =>
        b.id === blockId ? { ...b, items: b.items.filter((_, i) => i !== itemIndex) } : b
      ),
    }));
  };

  const updateSlideImage = (blockId, imageIndex, value) => {
    setPost((prev) => ({
      ...prev,
      contentBlocks: prev.contentBlocks.map((b) => {
        if (b.id !== blockId) return b;
        const images = [...b.images];
        images[imageIndex] = value;
        return { ...b, images };
      }),
    }));
  };

  const addSlideImage = (blockId) => {
    setPost((prev) => ({
      ...prev,
      contentBlocks: prev.contentBlocks.map((b) => (b.id === blockId ? { ...b, images: [...b.images, ''] } : b)),
    }));
  };

  const removeSlideImage = (blockId, imageIndex) => {
    setPost((prev) => ({
      ...prev,
      contentBlocks: prev.contentBlocks.map((b) =>
        b.id === blockId ? { ...b, images: b.images.filter((_, i) => i !== imageIndex) } : b
      ),
    }));
  };

  const handleBlockImageUpload = async (blockId, file) => {
    if (!file) return;
    setUploadingBlockImage(blockId);
    try {
      const url = await uploadBlogImage(file);
      updateBlock(blockId, { src: url });
    } catch (err) {
      setError('Failed to upload image.');
    } finally {
      setUploadingBlockImage(null);
    }
  };

  const handleSlideImageUpload = async (blockId, imageIndex, file) => {
    if (!file) return;
    setUploadingBlockImage(`${blockId}-${imageIndex}`);
    try {
      const url = await uploadBlogImage(file);
      updateSlideImage(blockId, imageIndex, url);
    } catch (err) {
      setError('Failed to upload image.');
    } finally {
      setUploadingBlockImage(null);
    }
  };

  /* --- FAQ --- */

  const addFaq = () => setPost((prev) => ({ ...prev, faqs: [...prev.faqs, { question: '', answer: '' }] }));
  const updateFaq = (index, field, value) => {
    setPost((prev) => {
      const faqs = [...prev.faqs];
      faqs[index] = { ...faqs[index], [field]: value };
      return { ...prev, faqs };
    });
  };
  const removeFaq = (index) => setPost((prev) => ({ ...prev, faqs: prev.faqs.filter((_, i) => i !== index) }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!stripHtml(post.title)) return setError('Title is required.');
    if (!stripHtml(post.excerpt)) return setError('Excerpt is required.');
    if (!stripHtml(post.author)) return setError('Author is required.');
    if (post.contentBlocks.length === 0) return setError('Add at least one content block.');

    setSaving(true);

    try {
      const payload = {
        ...post,
        slug: post.slug.trim() || slugify(stripHtml(post.title)),
        faqs: post.faqs.filter((f) => f.question.trim() || f.answer.trim()),
      };

      if (isEditing) {
        await updatePost(id, payload);
      } else {
        await createPost(payload);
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
          <p>Build the article from content blocks below - headings automatically build the table of contents.</p>
        </div>
        <div className="admin-page-header-actions">
          <button type="button" className="admin-btn admin-btn--secondary" onClick={() => navigate('/admin/blog')}>
            <i className="fas fa-arrow-left"></i> Back to Blog Posts
          </button>
        </div>
      </div>

      {error && (
        <div className="admin-login-error" style={{ maxWidth: 900 }}>
          <i className="fas fa-exclamation-circle"></i>
          <span>{error}</span>
        </div>
      )}

      <form className="admin-editor-form" onSubmit={handleSubmit}>
        <div className="admin-form-group">
          <label>Title *</label>
          <CKEditor
            editor={ClassicEditor}
            data={post.title}
            config={inlineEditorConfig}
            onChange={(event, editor) => setPost((prev) => ({ ...prev, title: editor.getData() }))}
          />
        </div>

        <div className="admin-form-group">
          <label>Subtitle</label>
          <CKEditor
            editor={ClassicEditor}
            data={post.subtitle}
            config={inlineEditorConfig}
            onChange={(event, editor) => setPost((prev) => ({ ...prev, subtitle: editor.getData() }))}
          />
        </div>

        <div className="admin-form-group">
          <label>Excerpt *</label>
          <CKEditor
            editor={ClassicEditor}
            data={post.excerpt}
            config={inlineEditorConfig}
            onChange={(event, editor) => setPost((prev) => ({ ...prev, excerpt: editor.getData() }))}
          />
          <p className="admin-field-hint">Short summary shown on the blog list page.</p>
        </div>

        {/* SEO */}
        <h2 className="admin-editor-section-title">SEO</h2>
        <div className="admin-form-group">
          <label htmlFor="metaTitle">Meta Title</label>
          <input type="text" id="metaTitle" name="metaTitle" value={post.metaTitle} onChange={handleChange} placeholder="Defaults to Title if left blank" />
        </div>
        <div className="admin-form-group">
          <label htmlFor="metaDescription">Meta Description</label>
          <textarea id="metaDescription" name="metaDescription" rows="2" value={post.metaDescription} onChange={handleChange} placeholder="Defaults to Excerpt if left blank" />
        </div>

        {/* Content Blocks */}
        <h2 className="admin-editor-section-title">Content Blocks *</h2>
        <div className="admin-blocks-toolbar">
          {BLOCK_TYPES.map((type) => (
            <button key={type} type="button" className="admin-block-add-btn" onClick={() => addBlock(type)}>
              <i className="fas fa-plus"></i> {blockTypeLabels[type]}
            </button>
          ))}
        </div>

        {post.contentBlocks.length === 0 ? (
          <div className="admin-blocks-empty">No content blocks yet — add some above.</div>
        ) : (
          <div className="admin-blocks-list">
            {post.contentBlocks.map((block, index) => (
              <div key={block.id} className="admin-block-card">
                <div className="admin-block-card-header">
                  <span className="admin-block-card-type">{blockTypeLabels[block.type]}</span>
                  <div className="admin-block-card-controls">
                    <button type="button" onClick={() => moveBlock(block.id, -1)} disabled={index === 0} title="Move up">
                      <i className="fas fa-arrow-up"></i>
                    </button>
                    <button type="button" onClick={() => moveBlock(block.id, 1)} disabled={index === post.contentBlocks.length - 1} title="Move down">
                      <i className="fas fa-arrow-down"></i>
                    </button>
                    <button type="button" className="admin-block-card-remove" onClick={() => removeBlock(block.id)} title="Remove block">
                      <i className="fas fa-trash"></i>
                    </button>
                  </div>
                </div>

                <div className="admin-block-card-body">
                  {block.type === 'heading' && (
                    <div className="admin-form-row">
                      <div className="admin-form-group" style={{ maxWidth: 140 }}>
                        <label>Level</label>
                        <select value={block.level} onChange={(e) => updateBlock(block.id, { level: Number(e.target.value) })}>
                          <option value={2}>H2</option>
                          <option value={3}>H3</option>
                        </select>
                      </div>
                      <div className="admin-form-group">
                        <label>Heading Text</label>
                        <input type="text" value={block.text} onChange={(e) => updateBlock(block.id, { text: e.target.value })} />
                      </div>
                    </div>
                  )}

                  {block.type === 'paragraph' && (
                    <CKEditor
                      editor={ClassicEditor}
                      data={block.html}
                      config={{ extraPlugins: [FirebaseUploadAdapterPlugin] }}
                      onChange={(event, editor) => updateBlock(block.id, { html: editor.getData() })}
                    />
                  )}

                  {block.type === 'image' && (
                    <>
                      <div className="admin-form-group">
                        <label>Image</label>
                        <input type="file" accept="image/*" onChange={(e) => handleBlockImageUpload(block.id, e.target.files[0])} />
                        {uploadingBlockImage === block.id && <span><i className="fas fa-spinner fa-spin"></i> Uploading...</span>}
                        {block.src && <img src={block.src} alt="" className="admin-image-preview" />}
                        <input
                          type="url"
                          value={block.src}
                          onChange={(e) => updateBlock(block.id, { src: e.target.value })}
                          placeholder="https://... (or upload a file above)"
                          style={{ marginTop: '0.5rem' }}
                        />
                      </div>
                      <div className="admin-form-row">
                        <div className="admin-form-group">
                          <label>Alt Text</label>
                          <input type="text" value={block.alt} onChange={(e) => updateBlock(block.id, { alt: e.target.value })} />
                        </div>
                        <div className="admin-form-group">
                          <label>Caption (optional)</label>
                          <input type="text" value={block.caption} onChange={(e) => updateBlock(block.id, { caption: e.target.value })} />
                        </div>
                      </div>
                    </>
                  )}

                  {block.type === 'list' && (
                    <>
                      <div className="admin-form-group" style={{ maxWidth: 200 }}>
                        <label>Style</label>
                        <select value={block.ordered ? 'ordered' : 'unordered'} onChange={(e) => updateBlock(block.id, { ordered: e.target.value === 'ordered' })}>
                          <option value="unordered">Bulleted</option>
                          <option value="ordered">Numbered</option>
                        </select>
                      </div>
                      {block.items.map((item, i) => (
                        <div key={i} className="admin-array-field-item">
                          <input type="text" value={item} onChange={(e) => updateListItem(block.id, i, e.target.value)} placeholder={`Item ${i + 1}`} />
                          <button type="button" className="admin-array-remove-btn" onClick={() => removeListItem(block.id, i)}>
                            <i className="fas fa-times"></i>
                          </button>
                        </div>
                      ))}
                      <button type="button" className="admin-array-add-btn" onClick={() => addListItem(block.id)}>
                        <i className="fas fa-plus"></i> Add item
                      </button>
                    </>
                  )}

                  {block.type === 'video' && (
                    <div className="admin-form-group">
                      <label>Video URL</label>
                      <input type="url" value={block.url} onChange={(e) => updateBlock(block.id, { url: e.target.value })} placeholder="YouTube or Vimeo link" />
                    </div>
                  )}

                  {block.type === 'link' && (
                    <div className="admin-form-row">
                      <div className="admin-form-group">
                        <label>URL</label>
                        <input type="url" value={block.url} onChange={(e) => updateBlock(block.id, { url: e.target.value })} placeholder="https://..." />
                      </div>
                      <div className="admin-form-group">
                        <label>Link Text</label>
                        <input type="text" value={block.text} onChange={(e) => updateBlock(block.id, { text: e.target.value })} placeholder="Defaults to the URL" />
                      </div>
                    </div>
                  )}

                  {block.type === 'slideshow' && (
                    <>
                      {block.images.map((img, i) => (
                        <div key={i} className="admin-form-group">
                          <label>Slide {i + 1}</label>
                          <div className="admin-array-field-item">
                            <input type="url" value={img} onChange={(e) => updateSlideImage(block.id, i, e.target.value)} placeholder="https://... (or upload)" />
                            <button type="button" className="admin-array-remove-btn" onClick={() => removeSlideImage(block.id, i)}>
                              <i className="fas fa-times"></i>
                            </button>
                          </div>
                          <input type="file" accept="image/*" onChange={(e) => handleSlideImageUpload(block.id, i, e.target.files[0])} />
                          {uploadingBlockImage === `${block.id}-${i}` && <span><i className="fas fa-spinner fa-spin"></i> Uploading...</span>}
                          {img && <img src={img} alt="" className="admin-image-preview" />}
                        </div>
                      ))}
                      <button type="button" className="admin-array-add-btn" onClick={() => addSlideImage(block.id)}>
                        <i className="fas fa-plus"></i> Add slide
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Live Preview */}
        <h2 className="admin-editor-section-title">Live Preview</h2>
        <div className="admin-blocks-preview">
          <BlogContentBlocks blocks={post.contentBlocks} />
        </div>

        {/* FAQ */}
        <h2 className="admin-editor-section-title">FAQ</h2>
        <button type="button" className="admin-array-add-btn" onClick={addFaq} style={{ marginBottom: '1rem' }}>
          <i className="fas fa-plus"></i> Add FAQ
        </button>
        {post.faqs.map((faq, index) => (
          <div key={index} className="admin-block-card">
            <div className="admin-block-card-header">
              <span className="admin-block-card-type">FAQ {index + 1}</span>
              <button type="button" className="admin-block-card-remove" onClick={() => removeFaq(index)} title="Remove FAQ">
                <i className="fas fa-trash"></i>
              </button>
            </div>
            <div className="admin-block-card-body">
              <div className="admin-form-group">
                <label>Question</label>
                <input type="text" value={faq.question} onChange={(e) => updateFaq(index, 'question', e.target.value)} />
              </div>
              <div className="admin-form-group">
                <label>Answer</label>
                <textarea rows="2" value={faq.answer} onChange={(e) => updateFaq(index, 'answer', e.target.value)} />
              </div>
            </div>
          </div>
        ))}

        {/* Author + Category */}
        <div className="admin-form-row">
          <div className="admin-form-group">
            <label>Author *</label>
            <CKEditor
              editor={ClassicEditor}
              data={post.author}
              config={inlineEditorConfig}
              onChange={(event, editor) => setPost((prev) => ({ ...prev, author: editor.getData() }))}
            />

            <label htmlFor="authorImage" style={{ marginTop: '0.75rem' }}>Author Image</label>
            <input type="file" id="authorImage" accept="image/*" onChange={handleAuthorImageUpload} />
            {uploadingAuthorImage && <span><i className="fas fa-spinner fa-spin"></i> Uploading...</span>}
            {post.authorImage && <img src={post.authorImage} alt="Author preview" className="admin-image-preview" />}
            <input
              type="url"
              value={post.authorImage}
              onChange={(e) => setPost((prev) => ({ ...prev, authorImage: e.target.value }))}
              placeholder="/images/example.jpg or https://..."
              style={{ marginTop: '0.5rem' }}
            />
          </div>

          <div className="admin-form-group">
            <label htmlFor="category">Category *</label>
            <select id="category" name="category" value={post.category} onChange={handleChange} required>
              {blogCategories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>

            <label htmlFor="imageFit" style={{ marginTop: '0.75rem' }}>Image Fit</label>
            <select id="imageFit" name="imageFit" value={post.imageFit} onChange={handleChange}>
              <option value="fill">Fill — crop to fit the frame</option>
              <option value="fit">Fit — show the entire image uncropped</option>
            </select>
            <p className="admin-field-hint">
              Displays at full width. "Fill" crops (centered) to cover the frame; "Fit" shows the entire image
              uncropped, letterboxed if its proportions don't match.
            </p>
          </div>
        </div>

        <div className="admin-form-group">
          <label htmlFor="coverImage">Cover Image</label>
          <input type="file" id="coverImage" accept="image/*" onChange={handleCoverImageUpload} />
          {uploadingCover && <span><i className="fas fa-spinner fa-spin"></i> Uploading...</span>}
          {post.image && <img src={post.image} alt="Cover preview" className="admin-image-preview" />}
          <input
            type="url"
            value={post.image}
            onChange={(e) => setPost((prev) => ({ ...prev, image: e.target.value }))}
            placeholder="https://... (or upload a file above)"
            style={{ marginTop: '0.5rem' }}
          />
        </div>

        <div className="admin-form-row">
          <div className="admin-form-group">
            <label htmlFor="date">Date</label>
            <input type="date" id="date" name="date" value={post.date} onChange={handleChange} />
          </div>
          <div className="admin-form-group">
            <label htmlFor="slug">Slug</label>
            <input type="text" id="slug" name="slug" value={post.slug} onChange={handleChange} placeholder="auto-generated-from-title" />
          </div>
        </div>

        <div className="admin-checkbox-group">
          <input type="checkbox" id="featured" name="featured" checked={post.featured} onChange={handleChange} />
          <label htmlFor="featured" style={{ marginBottom: 0 }}>Featured Blog</label>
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
