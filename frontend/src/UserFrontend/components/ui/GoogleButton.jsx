import { useEffect, useRef } from 'react';

const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

export default function GoogleButton({ onToken }) {
  const box = useRef(null);

  useEffect(() => {
    if (!clientId) return;
    const start = () => {
      if (!box.current) return;
      window.google.accounts.id.initialize({ client_id: clientId, callback: (r) => onToken(r.credential) });
      window.google.accounts.id.renderButton(box.current, { size: 'large', shape: 'pill', text: 'continue_with', width: 300 });
    };
    if (window.google?.accounts) return start();
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.onload = start;
    document.head.appendChild(script);
  }, []);

  return <div ref={box} style={{ display: 'flex', justifyContent: 'center' }} />;
}
