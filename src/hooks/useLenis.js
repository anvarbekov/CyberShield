'use client';

import { useEffect, useRef } from 'react';

export function useLenis() {
  const lenisRef = useRef(null);

  useEffect(() => {
    let Lenis;
    let raf;

    const init = async () => {
      try {
        const mod = await import('lenis').catch(() => import('@studio-freight/lenis'));
        Lenis = mod.default || mod.Lenis;
        lenisRef.current = new Lenis({
          duration: 1.2,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: 'vertical',
          smoothWheel: true,
        });

        const animate = (time) => {
          lenisRef.current?.raf(time);
          raf = requestAnimationFrame(animate);
        };

        raf = requestAnimationFrame(animate);
      } catch {
        // Lenis not available, fall back gracefully
      }
    };

    init();

    return () => {
      cancelAnimationFrame(raf);
      lenisRef.current?.destroy();
    };
  }, []);

  return lenisRef;
}
