/* Blog Detail Page - Full article view for a single blog post */
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import DotGrid from '../components/DotGrid';
import CTASection from '../components/CTASection';
import { featuredBlog, otherBlogs } from '../data/blogPosts';
import './Blog.css';
import './BlogDetail.css';

const BlogDetail = () => {
  const { id } = useParams();
  const allBlogs = [featuredBlog, ...otherBlogs];
  const blog = allBlogs.find((post) => String(post.id) === id);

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

  const relatedBlogs = allBlogs.filter((post) => post.id !== blog.id).slice(0, 3);

  return (
    <div className="blog-detail">
      {/* Hero Section */}
      <section className="blog-detail-hero">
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
          <div className="blog-detail-hero-content">
            <Link to="/blog" className="blog-detail-back-link">
              <i className="fas fa-arrow-left"></i> Back to Blog
            </Link>
            <div className="blog-detail-badge">
              <span className="blog-detail-badge-icon">◆</span>
              <span>{blog.category}</span>
            </div>
            <h1 className="blog-detail-title">{blog.title}</h1>
            <div className="blog-detail-meta">
              <div className="blog-detail-meta-item">
                <i className="fas fa-user"></i>
                <span>{blog.author}</span>
              </div>
              <div className="blog-detail-meta-item">
                <i className="fas fa-calendar"></i>
                <span>{blog.date}</span>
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
          <div className="blog-detail-image-wrapper">
            <img src={blog.image} alt={blog.title} className="blog-detail-image" />
          </div>
        </div>
      </section>

      {/* Article Body */}
      <section className="blog-detail-body">
        <div className="container">
          <article className="blog-detail-article">
            <p className="blog-detail-excerpt">{blog.excerpt}</p>
            {blog.content?.map((paragraph, index) => (
              <p key={index} className="blog-detail-paragraph">{paragraph}</p>
            ))}
          </article>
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
                    <img src={post.image} alt={post.title} className="blog-card-image" />
                  </div>
                  <div className="blog-card-content">
                    <h3 className="blog-card-title">{post.title}</h3>
                    <div className="blog-card-meta">
                      <div className="blog-card-author">
                        <i className="fas fa-user"></i>
                        <span>{post.author}</span>
                      </div>
                      <div className="blog-card-date">
                        <i className="fas fa-calendar"></i>
                        <span>{post.date}</span>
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

      <CTASection />
    </div>
  );
};

export default BlogDetail;
