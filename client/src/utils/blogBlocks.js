/* Content-block helpers shared by the blog admin editor and the public post
   renderer - one factory per block type, plus a video-URL-to-embed-URL helper. */

let counter = 0;
const newBlockId = () => `block-${Date.now()}-${counter++}`;

export const createBlock = (type) => {
  const id = newBlockId();
  switch (type) {
    case 'heading':
      return { id, type, level: 2, text: '' };
    case 'paragraph':
      return { id, type, html: '' };
    case 'image':
      return { id, type, src: '', alt: '', caption: '' };
    case 'list':
      return { id, type, ordered: false, items: [''] };
    case 'video':
      return { id, type, url: '' };
    case 'link':
      return { id, type, url: '', text: '' };
    case 'slideshow':
      return { id, type, images: [''] };
    default:
      return { id, type: 'paragraph', html: '' };
  }
};

export const blockTypeLabels = {
  heading: 'Heading',
  paragraph: 'Paragraph',
  image: 'Image',
  list: 'List',
  video: 'Video',
  link: 'Link',
  slideshow: 'Image Slideshow',
};

export const getEmbedUrl = (url) => {
  if (!url) return '';
  const youtube = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]+)/);
  if (youtube) return `https://www.youtube.com/embed/${youtube[1]}`;
  const vimeo = url.match(/vimeo\.com\/(\d+)/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`;
  return url;
};

/* Strips HTML tags for contexts that need plain text - page <title>, meta
   description, alt attributes, list/card views, admin tables - from fields
   (Title, Subtitle, Excerpt, Author) that are edited with CKEditor and may
   contain inline formatting like <strong>/<em>/<a>. */
export const stripHtml = (html) => {
  if (!html) return '';
  const div = document.createElement('div');
  div.innerHTML = html;
  return (div.textContent || div.innerText || '').trim();
};

export const slugify = (text) =>
  (text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
