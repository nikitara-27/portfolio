import { CENSE_PATH, PLAY_PATH, SHOW_CENSE_CASE_STUDY, SHOW_PLAY } from './hidden'

// Every page the production site serves. scripts/prerender.mjs writes a static
// HTML file for each, so direct links return 200 on GitHub Pages instead of
// going through 404.html. Keep in step with the <Routes> in src/App.jsx.
// `content`: the route whose page the file shows, when it isn't its own
// (/work redirects to the home page in the browser).
export const ROUTES = [
  { path: '/' },
  { path: '/about' },
  { path: '/resume' },
  SHOW_PLAY && { path: PLAY_PATH },
  SHOW_CENSE_CASE_STUDY && { path: CENSE_PATH },
  { path: '/work/immigrationenforcementreporter' },
  { path: '/work/homeward' },
  { path: '/work/bostonhacks' },
  { path: '/work', content: '/' },
].filter(Boolean)
