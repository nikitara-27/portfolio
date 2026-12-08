// Sized images for Picture (src/components/Picture.jsx).

// Screens under this width get an image's phone copy.
export const PHONE_MEDIA = '(max-width: 767px)'

// { src, phone, srcSet } from a phone copy and larger copies, e.g.
// sized(['a-720.webp', 720], ['a-1200.webp', 1200]).
export function sized([phone, phoneWidth], ...larger) {
  const all = [[phone, phoneWidth], ...larger]
  return {
    phone,
    src: larger.length ? larger[larger.length - 1][0] : phone,
    srcSet: all.map(([url, w]) => `${url} ${w}w`).join(', '),
  }
}
