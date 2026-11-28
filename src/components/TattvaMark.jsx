// The Tattva logo mark (the eight-armed spark and the corner bracket), drawn as strokes so it
// takes the current text colour and can be animated path by path.
export default function TattvaMark({ className = 'tmark', title }) {
  return (
    <svg
      className={className}
      viewBox="500 480 920 900"
      fill="none"
      stroke="currentColor"
      strokeWidth="84"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <path pathLength="1" d="M915 618V1330" />
      <path pathLength="1" d="M547 973H1284" />
      <path pathLength="1" d="M664 720L1168 1222" />
      <path pathLength="1" d="M655 1232L915 975" />
      <path pathLength="1" d="M993 552H1343V881" />
    </svg>
  );
}

export const Arrow = () => (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5" />
  </svg>
);
