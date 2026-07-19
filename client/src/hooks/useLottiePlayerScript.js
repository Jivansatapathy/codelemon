import { useEffect } from 'react';

/* Loads the <lottie-player> custom element script once for the whole app.
   Every service page needs this, but customElements.define() is permanent and
   global - injecting the script again on every page mount (the old per-page
   pattern) throws "the name 'lottie-player' has already been used with this
   registry" as soon as you navigate between two service pages. */
let injected = false;

export function useLottiePlayerScript() {
  useEffect(() => {
    if (injected || customElements.get('lottie-player')) return;
    injected = true;
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/@lottiefiles/lottie-player@latest/dist/lottie-player.js';
    script.async = true;
    document.body.appendChild(script);
  }, []);
}
