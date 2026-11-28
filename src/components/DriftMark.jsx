import { useEffect, useRef } from 'react';
import TattvaMark from './TattvaMark';

// A faint Tattva mark fixed at the screen's right edge. It fades in after the first screen
// and turns slowly as the page scrolls; it rests under reduced motion.
export default function DriftMark() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let queued = false;
    const update = () => {
      queued = false;
      const y = window.scrollY;
      const h = window.innerHeight;
      el.classList.toggle('is-on', y > h * 0.6);
      if (!still) el.style.transform = `translateY(${(Math.sin(y / h) * 40).toFixed(1)}px) rotate(${(y * 0.06).toFixed(1)}deg)`;
    };
    const onScroll = () => {
      if (!queued) { queued = true; requestAnimationFrame(update); }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return <div className="drift" ref={ref} aria-hidden="true"><TattvaMark className="" /></div>;
}
