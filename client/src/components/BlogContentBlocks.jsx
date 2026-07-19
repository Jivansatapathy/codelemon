/* Renders a post's contentBlocks array as real article HTML. Used by both the
   admin editor's Live Preview and the public BlogDetail page, so what you see
   while editing is exactly what gets published. */
import React, { useState } from 'react';
import { getEmbedUrl } from '../utils/blogBlocks';
import './BlogContentBlocks.css';

const Slideshow = ({ images }) => {
  const [index, setIndex] = useState(0);
  const valid = (images || []).filter(Boolean);
  if (valid.length === 0) return null;

  return (
    <div className="BlogBlock-slideshow">
      <div className="BlogBlock-slideshow-viewport">
        <img src={valid[index]} alt={`Slide ${index + 1}`} />
      </div>
      {valid.length > 1 && (
        <>
          <button
            type="button"
            className="BlogBlock-slideshow-nav BlogBlock-slideshow-nav--prev"
            onClick={() => setIndex((i) => (i - 1 + valid.length) % valid.length)}
            aria-label="Previous slide"
          >
            <i className="fas fa-chevron-left"></i>
          </button>
          <button
            type="button"
            className="BlogBlock-slideshow-nav BlogBlock-slideshow-nav--next"
            onClick={() => setIndex((i) => (i + 1) % valid.length)}
            aria-label="Next slide"
          >
            <i className="fas fa-chevron-right"></i>
          </button>
          <div className="BlogBlock-slideshow-dots">
            {valid.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`BlogBlock-slideshow-dot ${i === index ? 'is-active' : ''}`}
                onClick={() => setIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
              ></button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const BlogContentBlocks = ({ blocks }) => {
  if (!blocks || blocks.length === 0) return null;

  return (
    <div className="blog-detail-rich-content">
      {blocks.map((block) => {
        switch (block.type) {
          case 'heading': {
            if (!block.text) return null;
            const Tag = block.level === 3 ? 'h3' : 'h2';
            return <Tag key={block.id}>{block.text}</Tag>;
          }
          case 'paragraph':
            return block.html ? (
              <div key={block.id} dangerouslySetInnerHTML={{ __html: block.html }} />
            ) : null;
          case 'image':
            return block.src ? (
              <figure key={block.id} className="BlogBlock-figure">
                <img src={block.src} alt={block.alt || ''} />
                {block.caption && <figcaption>{block.caption}</figcaption>}
              </figure>
            ) : null;
          case 'list': {
            const items = (block.items || []).filter(Boolean);
            if (items.length === 0) return null;
            const ListTag = block.ordered ? 'ol' : 'ul';
            return (
              <ListTag key={block.id}>
                {items.map((item, i) => <li key={i}>{item}</li>)}
              </ListTag>
            );
          }
          case 'video':
            return block.url ? (
              <div key={block.id} className="BlogBlock-video">
                <iframe src={getEmbedUrl(block.url)} title="Embedded video" allowFullScreen frameBorder="0"></iframe>
              </div>
            ) : null;
          case 'link':
            return block.url ? (
              <p key={block.id}>
                <a href={block.url} target="_blank" rel="noopener noreferrer" className="BlogBlock-link">
                  {block.text || block.url} <i className="fas fa-arrow-up-right-from-square"></i>
                </a>
              </p>
            ) : null;
          case 'slideshow':
            return <Slideshow key={block.id} images={block.images} />;
          default:
            return null;
        }
      })}
    </div>
  );
};

export default BlogContentBlocks;
