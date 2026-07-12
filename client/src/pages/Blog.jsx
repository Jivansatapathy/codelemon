/* Blog Page - Featured blog and grid of other blog posts */
import React from 'react';
import { Link } from 'react-router-dom';
import DotGrid from '../components/DotGrid';
import { featuredBlog, otherBlogs } from '../data/blogPosts';
import './Blog.css';

const Blog = () => {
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
      <section className="blog-featured">
        <div className="container">
          <Link to={`/blog/${featuredBlog.id}`} className="blog-featured-card">
            <div className="blog-featured-tag">
              <span className="blog-featured-tag-icon">◆</span>
              <span>Featured Blog</span>
            </div>
            <div className="blog-featured-content">
              <div className="blog-featured-image-wrapper">
                <img 
                  src={featuredBlog.image} 
                  alt={featuredBlog.title}
                  className="blog-featured-image"
                />
                <div className="blog-featured-title-overlay">
                  <h2 className="blog-featured-title-overlay-text">{featuredBlog.title}</h2>
                </div>
              </div>
              <div className="blog-featured-details">
                <h2 className="blog-featured-title">{featuredBlog.title}</h2>
                <div className="blog-featured-meta">
                  <div className="blog-featured-author">
                    <i className="fas fa-user"></i>
                    <span>{featuredBlog.author}</span>
                  </div>
                  <div className="blog-featured-date">
                    <i className="fas fa-calendar"></i>
                    <span>{featuredBlog.date}</span>
                  </div>
                  <div className="blog-featured-category">
                    <span>{featuredBlog.category}</span>
                  </div>
                  <div className="blog-featured-read-time">
                    <i className="fas fa-clock"></i>
                    <span>{featuredBlog.readTime}</span>
                  </div>
                </div>
                <p className="blog-featured-excerpt">{featuredBlog.excerpt}</p>
                <div className="blog-featured-link">
                  Read More <i className="fas fa-arrow-right"></i>
                </div>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Other Blogs Section */}
      <section className="blog-other">
        <div className="container">
          <h2 className="blog-other-title">Other Blogs</h2>
          <div className="blog-other-grid">
            {otherBlogs.map((blog) => (
              <Link 
                key={blog.id} 
                to={`/blog/${blog.id}`}
                className="blog-card"
              >
                <div className="blog-card-image-wrapper">
                  <img 
                    src={blog.image} 
                    alt={blog.title}
                    className="blog-card-image"
                  />
                </div>
                <div className="blog-card-content">
                  <h3 className="blog-card-title">{blog.title}</h3>
                  <div className="blog-card-meta">
                    <div className="blog-card-author">
                      <i className="fas fa-user"></i>
                      <span>{blog.author}</span>
                    </div>
                    <div className="blog-card-date">
                      <i className="fas fa-calendar"></i>
                      <span>{blog.date}</span>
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
    </div>
  );
};

export default Blog;

