'use client';

import { useEffect, useRef } from 'react';

export default function SobatApp({ initialBoot }) {
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    window.__BOOT__ = initialBoot;

    if (!document.getElementById('sobat-spa-script')) {
      const s = document.createElement('script');
      s.id = 'sobat-spa-script';
      s.src = '/sobat-app.js';
      s.async = false;
      document.body.appendChild(s);
    }
  }, [initialBoot]);

  return (
    <>
      <noscript>Aplikasi ini membutuhkan JavaScript.</noscript>
      <div id="offline" className="hide" role="status">
        Anda sedang offline. Perubahan akan dicoba lagi saat tersambung.
      </div>
      <div id="root" aria-live="off" suppressHydrationWarning>
        <div className="auth">
          <div className="auth-hd">
            <div
              className="sk"
              style={{ width: 84, height: 84, borderRadius: '50%', opacity: 0.4 }}
            />
          </div>
        </div>
      </div>
      <div id="modalRoot" />
      <div id="toasts" aria-live="polite" />
    </>
  );
}
