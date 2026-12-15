# Design source files

Originals for images on the site. Nothing here is built or deployed (only
`public/` and `src/` end up in `dist/`).

- `cat-sitting.png`: the sitting cat as supplied (1000 × 1000).
- `cat-sitting.webp`, `cat-loaf.webp`: originals for the footer cats.
  `scripts/make-image-sizes.py` makes the published copies
  (`public/assets/images/cat-sitting-326.webp`, `cat-loaf-260.webp`) from them.
- `IMG_4181.jpg`: the Cense team at Demo Day (5712 × 4284), the source of
  `public/assets/cense/sized/team-demo-day-*.webp`.
- `cense-demo-day-poster.png`: the Cense Demo Day poster (3840 × 2160,
  supplied as "Cense — Demo Day Poster v2.png"), the source of
  `public/assets/cense/sized/demo-day-poster-*.webp`.
