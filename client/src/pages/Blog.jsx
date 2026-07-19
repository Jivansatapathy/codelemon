/* Blog Page - Featured blog and grid of other blog posts, sourced from Firestore (falls back to static seed data) */
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import DotGrid from '../components/DotGrid';
import { getPublishedPosts } from '../firebase/blogService';
import { featuredBlog as fallbackFeatured, otherBlogs as fallbackOthers } from '../data/blogPosts';
import { stripHtml } from '../utils/blogBlocks';
import './Blog.css';

const formatDate = (post) => {
  if (post.date) return post.date;
  const seconds = post.createdAt?.seconds;
  if (!seconds) return '';
  return new Date(seconds * 1000).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
};

const Blog = () => {
  const [posts, setPosts] = useState(null);
  const [usingFallback, setUsingFallback] = useState(false);

  useEffect(() => {
    let cancelled = false;

    getPublishedPosts()
      .then((data) => {
        if (cancelled) return;
        if (data.length === 0) {
          setPosts([{ ...fallbackFeatured, date: fallbackFeatured.date }, ...fallbackOthers.map((b) => ({ ...b }))]);
          setUsingFallback(true);
        } else {
          setPosts(data);
        }
      })
      .catch(() => {
        if (cancelled) return;
        setPosts([{ ...fallbackFeatured, date: fallbackFeatured.date }, ...fallbackOthers.map((b) => ({ ...b }))]);
        setUsingFallback(true);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (!posts) {
    return (
      <div className="blog-page">
        <div className="container" style={{ padding: '160px 0 80px', textAlign: 'center' }}>
          <i className="fas fa-spinner fa-spin" style={{ fontSize: '2rem', color: 'var(--brand-secondary)' }}></i>
        </div>
      </div>
    );
  }

  const [featured, ...others] = posts;

  return (
    <div className="blog-page">
      {/* Hero Section */}
      <section className="blog-hero">
        <DotGrid
          dotSize={4}
          gap={25}
          baseColor="#E5E5E5"
          activeColor="#A0A0A0"
          proximity={120}
          shockRadius={250}
          shockStrength={5}
          resistance={750}
          returnDuration={1.5}
        />
        <div className="container">
          <div className="blog-hero-content">
            <div className="blog-badge">
              <span className="blog-badge-icon">◆</span>
              <span>Our Blog</span>
            </div>
            <h1 className="blog-hero-title">
              Insights, Trends &
              <span className="blog-hero-title-accent"> Expert Knowledge</span>
            </h1>
            <p className="blog-hero-description">
              Stay updated with the latest trends, insights, and expert knowledge in technology,
              digital marketing, web development, and more.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Blog Section */}
      {featured && (
        <section className="blog-featured">
          <div className="container">
            <Link to={`/blog/${featured.id}`} className="blog-featured-card">
              <div className="blog-featured-tag">
                <span className="blog-featured-tag-icon">◆</span>
                <span>Featured Blog</span>
              </div>
              <div className="blog-featured-content">
                <div className="blog-featured-image-wrapper">
                  <img
                    src={featured.image}
                    alt={stripHtml(featured.title)}
                    className="blog-featured-image"
                  />
                  <div className="blog-featured-title-overlay">
                    <h2 className="blog-featured-title-overlay-text">{stripHtml(featured.title)}</h2>
                  </div>
                </div>
                <div className="blog-featured-details">
                  <h2 className="blog-featured-title">{stripHtml(featured.title)}</h2>
                  <div className="blog-featured-meta">
                    <div className="blog-featured-author">
                      <i className="fas fa-user"></i>
                      <span>{stripHtml(featured.author)}</span>
                    </div>
                    <div className="blog-featured-date">
                      <i className="fas fa-calendar"></i>
                      <span>{formatDate(featured)}</span>
                    </div>
                    <div className="blog-featured-category">
                      <span>{featured.category}</span>
                    </div>
                    <div className="blog-featured-read-time">
                      <i className="fas fa-clock"></i>
                      <span>{featured.readTime}</span>
                    </div>
                  </div>
                  <p className="blog-featured-excerpt">{stripHtml(featured.excerpt)}</p>
                  <div className="blog-featured-link">
                    Read More <i className="fas fa-arrow-right"></i>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* Other Blogs Section */}
      {others.length > 0 && (
        <section className="blog-other">
          <div className="container">
            <h2 className="blog-other-title">Other Blogs</h2>
            <div className="blog-other-grid">
              {others.map((blog) => (
                <Link
                  key={blog.id}
                  to={`/blog/${blog.id}`}
                  className="blog-card"
                >
                  <div className="blog-card-image-wrapper">
                    <img
                      src={blog.image}
                      alt={stripHtml(blog.title)}
                      className="blog-card-image"
                    />
                  </div>
                  <div className="blog-card-content">
                    <h3 className="blog-card-title">{stripHtml(blog.title)}</h3>
                    <div className="blog-card-meta">
                      <div className="blog-card-author">
                        <i className="fas fa-user"></i>
                        <span>{stripHtml(blog.author)}</span>
                      </div>
                      <div className="blog-card-date">
                        <i className="fas fa-calendar"></i>
                        <span>{formatDate(blog)}</span>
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
    </div>
  );
};

export default Blog;
