// Pieces shown in the Play page gallery (Figma "Play — FINAL", 531:375).
//
// The gallery and its filter buttons only appear once this list has at least
// one entry. The filter buttons are built from the categories used below, so
// a new category shows up as a filter automatically.
//
// Fields:
//   title        Shown under the image, e.g. "Riso animation".
//   description  One short line under the title, e.g. "Tsukimi bunnies, set to “Wishing”".
//   category     Filter + label on the tile, e.g. "Print & Riso", "Motion", "Campaigns", "Data viz".
//   image        An imported image or GIF (see example). Its own proportions
//                set the tile's height. Leave it out for a #F2F2F0 placeholder.
//   imageAlt     Describes the image for screen readers.
//   link         Optional. An external URL ("https://…") or a page on this
//                site ("/work/…"). With a link, the tile is clickable and
//                shows "Open →" on hover.
//
// Example — copy this into the list below and fill it in:
//
//   import risoBunnies from '../assets/images/play-riso-bunnies.gif'
//
//   {
//     title: 'Riso animation',
//     description: 'Tsukimi bunnies, set to “Wishing”',
//     category: 'Print & Riso',
//     image: risoBunnies,
//     imageAlt: 'Two riso-printed bunnies under a full moon',
//     link: 'https://www.instagram.com/p/…',
//   },

export const PLAY_PROJECTS = []
