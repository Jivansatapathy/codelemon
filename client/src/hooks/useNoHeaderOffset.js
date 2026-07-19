import { useEffect } from 'react';

/* body has a global padding-top (global.css) that exists solely to reserve
   space under the public site's fixed Header. Pages that don't render that
   Header - the admin panel and its login screen - don't need that spacer,
   and without this it leaves dead white space at the top of the page. */
export function useNoHeaderOffset() {
  useEffect(() => {
    document.body.classList.add('no-header-offset');
    return () => document.body.classList.remove('no-header-offset');
  }, []);
}
