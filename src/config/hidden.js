// Parts of the site that are built but hidden for launch. Nothing is
// deleted: set a flag back to true to bring that part back everywhere.
export const HIDDEN = {
  // Play page: the nav link (desktop + mobile) and the /play route.
  showPlay: false,
  // "Connecting the dots" (My design journey) section on the About page.
  showConnectingTheDots: false,
  // Bendi Wellness: its landing-page card, any Next project card that
  // points to it, and its case study route.
  showBendiCaseStudy: false,
}

export const PLAY_PATH = '/play'
export const BENDI_PATH = '/work/bendi'

// Routes that currently redirect to the home page.
const HIDDEN_PATHS = [!HIDDEN.showPlay && PLAY_PATH, !HIDDEN.showBendiCaseStudy && BENDI_PATH].filter(Boolean)

export function isHiddenPath(path) {
  return HIDDEN_PATHS.some((hidden) => path === hidden || path?.startsWith(`${hidden}/`))
}

export { HIDDEN_PATHS }
