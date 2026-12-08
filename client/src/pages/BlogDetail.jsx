/* Blog Detail Page - Full article view, sourced from Firestore (falls back to static seed data),
   with an auto-generated Table of Contents sidebar built from the article's headings. */
import React, { useEffect, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import CTASection from '../components/CTASection';
import { useSeo } from '../components/Seo';
import BlogContentBlocks from '../components/BlogContentBlocks';
import { getPostById, getPublishedPosts } from '../firebase/blogService';
import { featuredBlog, otherBlogs } from '../data/blogPosts';
import { slugify as slugifyText, stripHtml } from '../utils/blogBlocks';
import './Blog.css';
import './BlogDetail.css';

const fallbackPosts = [featuredBlog, ...otherBlogs];

const formatDate = (post) => {
  if (post.date) return post.date;
  const seconds = post.createdAt?.seconds;
  if (!seconds) return '';
  return new Date(seconds * 1000).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
};

const BlogDetail = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(undefined); // undefined = loading, null = not found
  const [relatedBlogs, setRelatedBlogs] = useState([]);
  const [toc, setToc] = useState([]);
  const [activeHeading, setActiveHeading] = useState(null);
  const articleRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      let found = null;
      try {
        found = await getPostById(id);
      } catch {
        found = null;
      }

      if (!found) {
        found = fallbackPosts.find((post) => String(post.id) === id) || null;
      }

      if (cancelled) return;
      setBlog(found);

      if (found) {
        try {
          const allPublished = await getPublishedPosts();
          const related = allPublished.filter((p) => p.id !== found.id).slice(0, 3);
          setRelatedBlogs(related.length > 0 ? related : fallbackPosts.filter((p) => p.id !== found.id).slice(0, 3));
        } catch {
          setRelatedBlogs(fallbackPosts.filter((p) => p.id !== found.id).slice(0, 3));
        }
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [id]);

  // SEO: meta title/description fall back to the post's title/excerpt when left blank.
  // Title/excerpt may contain inline HTML (edited via CKEditor) - strip it for these plain-text contexts.
  useSeo(blog === null ? { noindex: true, title: 'Blog Post Not Found | Code Lemon Technologies' } : blog && {
    title: `${stripHtml(blog.metaTitle) || stripHtml(blog.title)} | Code Lemon Technologies`,
    description: stripHtml(blog.metaDescription) || stripHtml(blog.excerpt),
    label: stripHtml(blog.title),
    image: blog.image,
    type: 'article',
    article: {
      author: stripHtml(blog.author)
        ? { '@type': 'Person', name: stripHtml(blog.author) }
        : { '@type': 'Organization', name: 'Code Lemon Technologies' },
      ...(blog.createdAt?.seconds && { datePublished: new Date(blog.createdAt.seconds * 1000).toISOString() }),
      ...(blog.updatedAt?.seconds && { dateModified: new Date(blog.updatedAt.seconds * 1000).toISOString() }),
    },
    faqs: (blog.faqs || [])
      .filter((f) => f.question && f.answer)
      .map(({ question, answer }) => ({ question, answer })),
  });

  // Build the Table of Contents from headings in the rendered article body
  useEffect(() => {
    if (!blog || !articleRef.current) return;

    const headingEls = articleRef.current.querySelectorAll('h2, h3');
    if (headingEls.length === 0) {
      setToc([]);
      return;
    }

    const entries = [];
    const usedIds = new Set();

    headingEls.forEach((el) => {
      let slug = slugifyText(el.textContent);
      let unique = slug;
      let i = 2;
      while (usedIds.has(unique)) {
        unique = `${slug}-${i++}`;
      }
      usedIds.add(unique);
      el.id = unique;
      entries.push({ id: unique, text: el.textContent, level: el.tagName === 'H2' ? 2 : 3 });
    });

    setToc(entries);
  }, [blog]);

  // Highlight the current section in the TOC while scrolling
  useEffect(() => {
    if (toc.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHeading(entry.target.id);
          }
        });
      },
      { rootMargin: '-100px 0px -70% 0px' }
    );

    toc.forEach(({ id: headingId }) => {
      const el = document.getElementById(headingId);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [toc]);

  const handleTocClick = (headingId) => {
    document.getElementById(headingId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (blog === undefined) {
    return (
      <div className="blog-detail">
        <div className="container" style={{ padding: '160px 0 80px', textAlign: 'center' }}>
          <i className="fas fa-spinner fa-spin" style={{ fontSize: '2rem', color: 'var(--brand-secondary)' }}></i>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="blog-detail">
        <div className="container">
          <h1>Blog Post Not Found</h1>
          <Link to="/blog">Back to Blog</Link>
        </div>
      </div>
    );
  }

  const hasBlocks = Array.isArray(blog.contentBlocks) && blog.contentBlocks.length > 0;
  const isLegacyContent = !hasBlocks && Array.isArray(blog.content);
  const faqs = (blog.faqs || []).filter((f) => f.question || f.answer);

  return (
    <div className="blog-detail">
      {/* Hero Section */}
      <section className="blog-detail-hero">
        <div className="container">
          <div className="blog-detail-hero-content">
            <Link to="/blog" className="blog-detail-back-link">
              <i className="fas fa-arrow-left"></i> Back to Blog
            </Link>
            <div className="blog-detail-badge">
              <span className="blog-detail-badge-icon">◆</span>
              <span>{blog.category}</span>
            </div>
            <h1 className="blog-detail-title" dangerouslySetInnerHTML={{ __html: blog.title }} />
            {blog.subtitle && <p className="blog-detail-subtitle" dangerouslySetInnerHTML={{ __html: blog.subtitle }} />}
            <div className="blog-detail-meta">
              <div className="blog-detail-meta-item">
                {blog.authorImage ? (
                  <img src={blog.authorImage} alt={stripHtml(blog.author)} className="blog-detail-author-avatar" />
                ) : (
                  <i className="fas fa-user"></i>
                )}
                <span dangerouslySetInnerHTML={{ __html: blog.author }} />
              </div>
              <div className="blog-detail-meta-item">
                <i className="fas fa-calendar"></i>
                <span>{formatDate(blog)}</span>
              </div>
              <div className="blog-detail-meta-item">
                <i className="fas fa-clock"></i>
                <span>{blog.readTime}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="blog-detail-image-section">
        <div className="container">
          <div className={`blog-detail-image-wrapper blog-detail-image-wrapper--${blog.imageFit === 'fit' ? 'fit' : 'fill'}`}>
            <img src={blog.image} alt={stripHtml(blog.title)} className="blog-detail-image" />
          </div>
        </div>
      </section>

      {/* Article Body + Table of Contents */}
      <section className="blog-detail-body">
        <div className="container">
          <div className={`blog-detail-layout ${toc.length > 0 ? 'blog-detail-layout--with-toc' : ''}`}>
            <article className="blog-detail-article" ref={articleRef}>
              <p className="blog-detail-excerpt" dangerouslySetInnerHTML={{ __html: blog.excerpt }} />
              {hasBlocks ? (
                <BlogContentBlocks blocks={blog.contentBlocks} />
              ) : isLegacyContent ? (
                blog.content?.map((paragraph, index) => (
                  <p key={index} className="blog-detail-paragraph">{paragraph}</p>
                ))
              ) : (
                <div
                  className="blog-detail-rich-content"
                  dangerouslySetInnerHTML={{ __html: blog.content || '' }}
                />
              )}

              {faqs.length > 0 && (
                <div className="blog-detail-faq">
                  <h2>Frequently Asked Questions</h2>
                  {faqs.map((faq, index) => (
                    <details key={index} className="blog-detail-faq-item">
                      <summary>{faq.question}</summary>
                      <p>{faq.answer}</p>
                    </details>
                  ))}
                </div>
              )}
            </article>

            {toc.length > 0 && (
              <aside className="blog-detail-toc">
                <div className="blog-detail-toc-inner">
                  <h4 className="blog-detail-toc-title">Table of Contents</h4>
                  <ul className="blog-detail-toc-list">
                    {toc.map((item) => (
                      <li
                        key={item.id}
                        className={`blog-detail-toc-item blog-detail-toc-item--h${item.level} ${activeHeading === item.id ? 'blog-detail-toc-item--active' : ''}`}
                      >
                        <button onClick={() => handleTocClick(item.id)}>{item.text}</button>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            )}
          </div>
        </div>
      </section>

      {/* Related Posts */}
      {relatedBlogs.length > 0 && (
        <section className="blog-detail-related">
          <div className="container">
            <h2 className="blog-detail-related-title">More Insights</h2>
            <div className="blog-detail-related-grid">
              {relatedBlogs.map((post) => (
                <Link key={post.id} to={`/blog/${post.id}`} className="blog-card">
                  <div className="blog-card-image-wrapper">
                    <img src={post.image} alt={stripHtml(post.title)} className="blog-card-image" />
                  </div>
                  <div className="blog-card-content">
                    <h3 className="blog-card-title">{stripHtml(post.title)}</h3>
                    <div className="blog-card-meta">
                      <div className="blog-card-author">
                        <i className="fas fa-user"></i>
                        <span>{stripHtml(post.author)}</span>
                      </div>
                      <div className="blog-card-date">
                        <i className="fas fa-calendar"></i>
                        <span>{formatDate(post)}</span>
                      </div>
                    </div>
                    <div className="blog-card-link">
                      Read More <i className="fas fa-arrow-right"></i>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection variant="service" />
    </div>
  );
};

export default BlogDetail;
