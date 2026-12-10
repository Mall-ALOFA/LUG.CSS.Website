'use client';

import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    netlifyIdentity: any;
    CMS: any;
  }
}

export default function AdminClient() {
  const cmsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load Netlify Identity Widget
    if (typeof window !== 'undefined') {
      const script = document.createElement('script');
      script.src = 'https://identity.netlify.com/v1/netlify-identity-widget.js';
      script.async = true;
      document.head.appendChild(script);
    }

    // Load Decap CMS via UMD bundle
    const loadDecapCMS = async () => {
      if (typeof window === 'undefined') return;
      
      // Wait for Netlify Identity to be available
      await new Promise<void>((resolve) => {
        const checkIdentity = () => {
          if (window.netlifyIdentity) {
            resolve();
          } else {
            setTimeout(checkIdentity, 100);
          }
        };
        checkIdentity();
      });

      // Load Decap CMS script
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/decap-cms@^3.0.0/dist/decap-cms.js';
      script.async = true;
      document.head.appendChild(script);

      script.onload = () => {
        // Decap CMS auto-initializes when it finds the config.yml
        if (window.CMS) {
          window.CMS.init({ config: { load_config_file: true } });
        }
      };
    };

    loadDecapCMS();
  }, []);

  return (
    <div id="decap-cms" ref={cmsRef} />
  );
}