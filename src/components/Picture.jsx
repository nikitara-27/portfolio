import { PHONE_MEDIA } from '../lib/images'

// A responsive image. `image` is a URL, or { src, phone, srcSet }:
// - phone: what screens under 768px get (about 2x a phone's display size),
//   whatever their pixel density, so phones never download the big copy.
// - src / srcSet (+ the `sizes` prop): what everything else picks from.
// Other props go on the <img>. <picture> is display: contents (global.css),
// so layout styles on the <img> work as if it stood alone.
function Picture({ image, sizes, alt = '', ...img }) {
  if (!image || typeof image === 'string') return <img src={image} alt={alt} {...img} />
  const { src, phone, srcSet } = image
  return (
    <picture>
      {phone && <source media={PHONE_MEDIA} srcSet={phone} />}
      <img src={src} srcSet={srcSet} sizes={srcSet ? sizes : undefined} alt={alt} {...img} />
    </picture>
  )
}

export default Picture
