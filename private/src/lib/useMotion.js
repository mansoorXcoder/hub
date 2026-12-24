import { useEffect, useState } from 'react';

export function useMotion(enabled) {
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [visible, setVisible] = useState(() => !document.hidden);
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const motion = () => setReduced(media.matches);
    const visibility = () => setVisible(!document.hidden);
    media.addEventListener('change', motion);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      media.removeEventListener('change', motion);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);
  return { motion: enabled && !reduced, visible };
}

export function usePause() {
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  return [
    hover || focus,
    {
      onPointerEnter: () => setHover(true),
      onPointerLeave: () => setHover(false),
      onPointerDown: () => setHover(true),
      onPointerCancel: () => setHover(false),
      onFocus: () => setFocus(true),
      onBlur: () => setFocus(false),
    },
  ];
}
