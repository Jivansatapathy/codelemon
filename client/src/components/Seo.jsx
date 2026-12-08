/* Keeps <head> in step with the current route. <RouteSeo> applies the defaults
   from data/seo.js; detail pages call useSeo() to refine them once loaded. */
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getSeo, headTags } from '../data/seo';

function applySeo(seo) {
  document.title = seo.title;
  document.head.querySelectorAll('[data-seo]').forEach((el) => el.remove());
  headTags(seo).forEach(([tag, attrs, text]) => {
    const el = document.createElement(tag);
    Object.entries(attrs).forEach(([name, value]) => el.setAttribute(name, value));
    if (text) el.textContent = text;
    el.setAttribute('data-seo', '');
    document.head.appendChild(el);
  });
}

export function useSeo(overrides) {
  const { pathname } = useLocation();
  const key = overrides ? JSON.stringify(overrides) : '';

  useEffect(() => {
    if (key) applySeo(getSeo(pathname, JSON.parse(key)));
  }, [pathname, key]);
}

export default function RouteSeo() {
  const { pathname } = useLocation();

  useEffect(() => {
    applySeo(getSeo(pathname));
  }, [pathname]);

  return null;
}
