// Parts of the site that are built but not launched yet. Each flag is
// import.meta.env.DEV: on with `npm run dev` (localhost), off in the
// production build, where the code is left out entirely so nothing leaks.
// Set a flag to true to launch that part everywhere.

// Play page: the nav link (desktop + mobile) and the /play route.
export const SHOW_PLAY = import.meta.env.DEV
// "Connecting the dots" (My design journey) section on the About page.
export const SHOW_CONNECTING_THE_DOTS = import.meta.env.DEV
// Bendi Wellness: its landing-page card, any Next project card that points
// to it, and its case study route.
export const SHOW_BENDI_CASE_STUDY = import.meta.env.DEV

export const PLAY_PATH = '/play'
export const BENDI_PATH = '/work/bendi'

// Routes that redirect to the home page while their section is off.
const HIDDEN_PATHS = [!SHOW_PLAY && PLAY_PATH, !SHOW_BENDI_CASE_STUDY && BENDI_PATH].filter(Boolean)

export function isHiddenPath(path) {
  return HIDDEN_PATHS.some((hidden) => path === hidden || path?.startsWith(`${hidden}/`))
}

export { HIDDEN_PATHS }
