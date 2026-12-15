// Title, description and link-preview image for every page. Used in two places:
// scripts/prerender.mjs writes them into each page's static HTML at build time
// (what crawlers and link previews read), and RouteFocus updates the title and
// description after client-side navigation.

export const SITE = 'Niki Taradash'
export const SITE_URL = 'https://nikitaradash.com'

const SITE_DESCRIPTION = 'Niki Taradash is a product designer who turns clunky, confusing tools into ones people trust.'

// Link-preview images live in /public so their URLs never change.
const SITE_IMAGE = {
  src: '/og-cat-2x.png',
  width: 2400,
  height: 1260,
  alt: 'Niki Taradash, product designer, with an illustrated cat',
}

const caseStudyImage = (name, alt) => ({ src: `/og/${name}.jpg`, width: 1200, height: 630, alt })

const ROUTE_META = {
  '/': {
    title: `${SITE} — Product Designer`,
  },
  '/about': {
    title: `About — ${SITE}`,
  },
  '/resume': {
    title: `Resume — ${SITE}`,
    description: 'Resume of Niki Taradash, product designer: experience, education and skills.',
  },
  '/play': {
    title: `Play — ${SITE}`,
  },
  '/work/cense': {
    title: `Cense · ${SITE}`,
    description:
      'How Niki Taradash built the design system for Cense, a live web app that guides students to their first credit card.',
    image: caseStudyImage('cense', 'Cense app on a phone: the first-month screen with two of three stars lit'),
  },
  '/work/immigrationenforcementreporter': {
    title: `Immigration Enforcement Reporter · ${SITE}`,
    description:
      'How Niki Taradash audited a civic mapping tool and rewrote its About section to close the gap between what users expected and what it offers.',
    image: caseStudyImage('immigration-enforcement-reporter', 'Immigration Enforcement Reporter mapping tool shown on a desktop monitor'),
  },
  '/work/homeward': {
    title: `Homeward Scoring Platform · ${SITE}`,
    description:
      'How Niki Taradash turned a board game’s clunky Excel scoring sheet into a friendly tablet tool for players of every background.',
    image: caseStudyImage('homeward', 'Homeward scoring platform shown on a tablet'),
  },
  '/work/bostonhacks': {
    title: `BostonHacks 2025 · ${SITE}`,
    description:
      'How Niki Taradash art directed a Frutiger Aero–inspired identity for BostonHacks 2025, across social, web and merch.',
    image: caseStudyImage('bostonhacks', 'BostonHacks 2025 brand shown on a laptop'),
  },
}

// Full meta for a path; pages without their own description or image use the
// site-wide ones. Unknown paths get the site title.
export function routeMeta(pathname) {
  const meta = ROUTE_META[pathname] ?? { title: SITE }
  return {
    title: meta.title,
    description: meta.description ?? SITE_DESCRIPTION,
    image: meta.image ?? SITE_IMAGE,
    url: SITE_URL + (pathname === '/' ? '' : pathname),
  }
}
