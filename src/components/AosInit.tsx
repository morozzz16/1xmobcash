'use client';

import React, { useEffect } from 'react';
import Script from 'next/script';

export default function AosInit() {
  useEffect(() => {
    // Динамически создаем и добавляем тег стилей на стороне клиента.
    // Это полностью убирает ошибку Webpack и не блокирует серверный рендеринг (FCP).
    if (typeof window !== 'undefined' && !document.getElementById('aos-custom-css')) {
      const link = document.createElement('link');
      link.id = 'aos-custom-css';
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/aos@2.3.1/dist/aos.css';
      document.head.appendChild(link);
    }
  }, []);

  return (
    <Script 
      src="https://unpkg.com/aos@2.3.1/dist/aos.js" 
      // Изменили lazyOnload на afterInteractive, чтобы робот Google быстрее 
      // инициализировал анимации и не фиксировал скрытый контент (opacity: 0)
      strategy="afterInteractive" 
      onLoad={() => {
        const AOS = (typeof window !== 'undefined' ? (window as unknown as { AOS?: { init: (opts: Record<string, unknown>) => void } }).AOS : undefined);
        if (AOS) {
          AOS.init({
            duration: 800,
            once: true,
            offset: 100,
          });
        }
      }}
    />
  );
}