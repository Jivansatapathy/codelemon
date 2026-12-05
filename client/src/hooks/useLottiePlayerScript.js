import { useEffect, useState } from 'react';

let playerScript;

function loadPlayer() {
  if (customElements.get('lottie-player')) return Promise.resolve();
  if (playerScript) return playerScript;

  playerScript = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    const fail = () => {
      script.remove();
      reject(new Error('Lottie player could not load'));
    };
    script.src = 'https://unpkg.com/@lottiefiles/lottie-player@2.0.12/dist/lottie-player.js';
    script.async = true;
    script.addEventListener('error', fail, { once: true });
    script.addEventListener('load', () => {
      if (customElements.get('lottie-player')) resolve();
      else fail();
    }, { once: true });
    document.body.appendChild(script);
  }).catch((error) => {
    playerScript = undefined;
    throw error;
  });

  return playerScript;
}

export function useLottiePlayerScript(enabled = true) {
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    if (!enabled) return undefined;
    let active = true;
    setStatus('loading');
    loadPlayer().then(
      () => { if (active) setStatus('ready'); },
      () => { if (active) setStatus('error'); }
    );
    return () => { active = false; };
  }, [enabled]);

  return status;
}
