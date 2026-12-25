import eventPhotos from '../content/event-photos.json';

const base = 'https://res.cloudinary.com/douykqzxx';

// A Cloudinary image URL; `t` is the transform, e.g. "c_fill,g_auto:faces,w_800,h_600".
// Local files (paths starting with /) are served as they are, from /public.
export const img = (id, t = 'w_1200') => (id.startsWith('/') ? id : `${base}/image/upload/f_auto,q_auto,${t}/${id}`);
export const videoPoster = (id, t = 'w_1200') => `${base}/video/upload/f_jpg,so_auto,${t}/${id}.jpg`;
export const videoSrc = (id) => `${base}/video/upload/f_auto,q_auto/${id}`;

export const photosFor = (slug) => eventPhotos[slug] || [];
