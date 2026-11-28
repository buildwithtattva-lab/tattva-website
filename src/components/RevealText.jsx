import { createElement, useEffect, useRef, useState } from 'react';

const useInView = (threshold = 0.5) => {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) { setSeen(true); return undefined; }
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); observer.disconnect(); }
    }, { threshold });
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);
  return [ref, seen];
};

// A heading whose words rise in one after another the first time it scrolls into view.
// Screen readers get the plain sentence; under reduced motion the words simply show.
export function RevealText({ as = 'h2', text, className = '', ...rest }) {
  const [ref, seen] = useInView(0.6);
  const words = text.split(' ');
  return createElement(
    as,
    { ref, className: `reveal-text${seen ? ' is-in' : ''} ${className}`.trim(), 'aria-label': text, ...rest },
    words.flatMap((word, i) => [
      <span className="reveal-text__w" aria-hidden="true" key={i}>
        <span style={{ '--i': i }}>{word}</span>
      </span>,
      i < words.length - 1 ? ' ' : null
    ])
  );
}

// A number like "1,000+" that counts up from zero once it is on screen.
export function CountUp({ value }) {
  const [ref, seen] = useInView(0.6);
  const target = Number(String(value).replace(/[^\d]/g, ''));
  const suffix = String(value).replace(/[\d,]/g, '');
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!seen) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(target); return undefined; }
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / 1400);
      setN(Math.round(target * (1 - (1 - t) ** 3)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [seen, target]);

  return <span ref={ref} aria-label={value}><span aria-hidden="true">{n.toLocaleString('en-IN')}{suffix}</span></span>;
}
