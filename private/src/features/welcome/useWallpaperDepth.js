import { useEffect } from 'react';

// Keep scenery usable before the optional animation code loads.
export function useWallpaperDepth(surfaceRef, wallpaperRef, enabled) {
  useEffect(() => {
    if (!enabled) return;
    const surface = surfaceRef.current;
    const wallpaper = wallpaperRef.current;
    const media = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let alive = true;
    let point = null;
    let engine;
    let requested = false;
    let context;
    let moveX;
    let moveY;

    function animate() {
      if (!alive || !media.matches || document.hidden || !point || !engine) return;
      if (!context) {
        context = engine.context(() => {
          const options = { duration: 0.65, ease: 'power2.out' };
          moveX = engine.quickTo(wallpaper, 'x', options);
          moveY = engine.quickTo(wallpaper, 'y', options);
        });
      }
      moveX((0.5 - point.x / window.innerWidth) * 18);
      moveY((0.5 - point.y / window.innerHeight) * 18);
    }

    function onPointerMove(event) {
      if (!media.matches || document.hidden || event.pointerType !== 'mouse') return;
      point = { x: event.clientX, y: event.clientY };
      if (!requested) {
        requested = true;
        import('gsap').then(({ gsap }) => {
          engine = gsap;
          animate();
        }).catch(() => {
          // Retain the static artwork if the enhancement cannot load.
        });
      }
      animate();
    }

    function recenter() {
      point = null;
      if (context) {
        moveX(0);
        moveY(0);
      }
    }

    function reset() {
      point = null;
      context?.revert();
      context = undefined;
    }

    surface.addEventListener('pointermove', onPointerMove, { passive: true });
    surface.addEventListener('pointerleave', recenter);
    media.addEventListener('change', reset);
    document.addEventListener('visibilitychange', reset);
    return () => {
      alive = false;
      surface.removeEventListener('pointermove', onPointerMove);
      surface.removeEventListener('pointerleave', recenter);
      media.removeEventListener('change', reset);
      document.removeEventListener('visibilitychange', reset);
      reset();
    };
  }, [surfaceRef, wallpaperRef, enabled]);
}
