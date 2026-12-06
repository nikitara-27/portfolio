import CenseHero from '../components/CenseHero'
import { CENSE_PATH, isHiddenPath } from './hidden'
import luceMockup from '../assets/images/luce-mockup.jpg'
import homewardMockup from '../assets/images/homeward-mockup.jpg'
import bhacksMockup from '../assets/images/bhacks-mockup.jpg'

// The "Next project" card at the bottom of each case study, in the same
// order as the landing grid; the last one loops back to the first. Case
// studies switched off in src/config/hidden.js are skipped.
const ORDER = [
  {
    href: CENSE_PATH,
    title: 'Cense',
    shortDescription: 'Student credit card app',
    description: 'Built the design system for a live web app that guides students to their first credit card.',
    cover: <CenseHero fill alt="" />,
  },
  {
    href: '/work/immigrationenforcementreporter',
    title: 'Immigration Enforcement Reporter',
    shortDescription: 'Civic map UX audit',
    description: 'Audited a civic mapping tool and rewrote its About section to close a trust gap.',
    image: luceMockup,
  },
  {
    href: '/work/homeward',
    title: 'Homeward Scoring Platform',
    shortDescription: 'Urban planning game tool',
    description: 'Turned a board game’s clunky Excel scoring sheet into a friendly tablet tool for players of every background.',
    image: homewardMockup,
  },
  {
    href: '/work/bostonhacks',
    title: 'BostonHacks 2025',
    shortDescription: 'Hackathon brand identity',
    description: 'Art directed a Frutiger Aero–inspired identity for BU’s largest student-run hackathon, across social, web and merch.',
    image: bhacksMockup,
  },
]

// The next live case study after `href`, or undefined if there's none.
export function nextProject(href) {
  const i = ORDER.findIndex((p) => p.href === href)
  for (let k = 1; k < ORDER.length; k++) {
    const candidate = ORDER[(i + k) % ORDER.length]
    if (!isHiddenPath(candidate.href)) return candidate
  }
  return undefined
}
