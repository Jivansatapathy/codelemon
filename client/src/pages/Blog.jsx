/* Blog Page - Featured blog and grid of other blog posts */
import React from 'react';
import { Link } from 'react-router-dom';
import DotGrid from '../components/DotGrid';
import './Blog.css';

const Blog = () => {

  const featuredBlog = {
    id: 1,
    title: 'Dark Patterns in Ecommerce are Rising: Here\'s How to Build Website Ethically',
    author: 'Ayan Sarkar',
    date: 'June 16, 2025',
    excerpt: 'Dark patterns manipulate e-commerce shoppers learn the 10 deceptive tactics plaguing shopping experiences and how to build ethical websites that prioritize user trust and transparency.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=600&fit=crop',
    category: 'Ecommerce',
    readTime: '8 min read'
  };

  const otherBlogs = [
    {
      id: 2,
      title: 'How to Build Topical Authority with E-E-A-T to Boost Rankings',
      author: 'Atanu Sarkar',
      date: 'October 27, 2025',
      excerpt: 'Learn how to establish topical authority using E-E-A-T principles to improve your search engine rankings and build trust with your audience.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
      category: 'SEO',
      readTime: '6 min read'
    },
    {
      id: 3,
      title: 'Vibe Coding vs Custom Web Development? Choose Creativity, Not AI',
      author: 'Atanu Sarkar',
      date: 'October 22, 2025',
      excerpt: 'Explore the differences between AI-powered coding and custom web development, and why creativity and human expertise still matter.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
      category: 'Web Development',
      readTime: '7 min read'
    },
    {
      id: 4,
      title: 'Why You Should Hire a CRO Agency Instead of Doing It Yourself',
      author: 'Atanu Sarkar',
      date: 'September 24, 2025',
      excerpt: 'Discover the benefits of working with a conversion rate optimization agency and why DIY approaches often fall short.',
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop',
      category: 'Marketing',
      readTime: '5 min read'
    },
    {
      id: 5,
      title: 'What Makes the Best Content Marketing Agencies: The SCALE Framework',
      author: 'Atanu Sarkar',
      date: 'September 18, 2025',
      excerpt: 'Learn about the SCALE framework that defines the best content marketing agencies and how to choose the right partner.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop',
      category: 'Content Marketing',
      readTime: '9 min read'
    },
    {
      id: 6,
      title: '2,800 Elephants Saved by AI-Based Warning System - Can India\'s AI Do More?',
      author: 'Atanu Sarkar',
      date: 'September 10, 2025',
      excerpt: 'Explore how AI technology is being used to protect wildlife and what more can be done with AI in India.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
      category: 'AI & Technology',
      readTime: '10 min read'
    },
    {
      id: 7,
      title: 'How To Collect Product Ratings And Reviews For Your Shopify Store',
      author: 'Atanu Sarkar',
      date: 'September 12, 2025',
      excerpt: 'A comprehensive guide on collecting and managing product ratings and reviews to boost your Shopify store\'s credibility.',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop',
      category: 'Ecommerce',
      readTime: '6 min read'
    },
    {
      id: 8,
      title: 'CEO vs SEO: The Ultimate Battle for Web Traffic Dominance',
      author: 'Atanu Sarkar',
      date: 'September 6, 2025',
      excerpt: 'Understanding the relationship between CEO decisions and SEO strategies in driving web traffic and business growth.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
      category: 'SEO',
      readTime: '8 min read'
    },
    {
      id: 9,
      title: 'Top 4 Digital Transformation & Solutions Powering Real Estate Startups',
      author: 'Ayan Sarkar',
      date: 'August 26, 2025',
      excerpt: 'Discover the key digital transformation solutions that are revolutionizing the real estate industry and powering startup success.',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop',
      category: 'Real Estate',
      readTime: '7 min read'
    },
    {
      id: 10,
      title: 'AI Chatbots Out of Control: What You Need to Know!',
      author: 'Atanu Sarkar',
      date: 'August 19, 2025',
      excerpt: 'Learn about the challenges and opportunities with AI chatbots and how to implement them effectively for your business.',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop',
      category: 'AI & Technology',
      readTime: '9 min read'
    }
  ];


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

