import { useCallback, useEffect, useState } from 'react';
import { img, videoPoster, videoSrc } from '../lib/cld';

// A masonry gallery of one event's photos and videos, opening each in a lightbox.
export default function Gallery({ items, label }) {
  const [index, setIndex] = useState(-1);
  const close = useCallback(() => setIndex(-1), []);
  const step = useCallback((d) => setIndex((i) => (i + d + items.length) % items.length), [items.length]);

  useEffect(() => {
    if (index < 0) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [index, close, step]);

  const current = items[index];

  return (
    <>
      <div className="gallery">
        {items.map((item, i) => {
          const isVideo = item.type === 'video';
          const ratio = item.width && item.height ? item.width / item.height : 4 / 3;
          return (
            <button
              type="button"
              key={item.id}
              className={isVideo ? 'is-video' : undefined}
              onClick={() => setIndex(i)}
              aria-label={`Open ${isVideo ? 'video' : 'photo'} ${i + 1} of ${items.length} from ${label}`}
            >
              <img
                src={isVideo ? videoPoster(item.id, 'w_700') : img(item.id, 'c_limit,w_700')}
                alt=""
                loading="lazy"
                width="700"
                height={Math.round(700 / ratio)}
              />
            </button>
          );
        })}
      </div>

      {current && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${label}, ${index + 1} of ${items.length}`} onClick={(e) => e.target === e.currentTarget && close()}>
          {current.type === 'video'
            ? <video src={videoSrc(current.id)} poster={videoPoster(current.id)} controls autoPlay playsInline />
            : <img src={img(current.id, 'c_limit,w_1800')} alt={`${label}, photo ${index + 1}`} />}
          <button type="button" className="lb-close" onClick={close} aria-label="Close" autoFocus>×</button>
          {items.length > 1 && (
            <>
              <button type="button" className="lb-prev" onClick={() => step(-1)} aria-label="Previous">‹</button>
              <button type="button" className="lb-next" onClick={() => step(1)} aria-label="Next">›</button>
            </>
          )}
          <p className="lb-count">{index + 1} / {items.length}</p>
        </div>
      )}
    </>
  );
}
