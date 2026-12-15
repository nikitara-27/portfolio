import Footer from '../components/Footer'
import IntroBar from '../components/IntroBar'
import CenseHero from '../components/CenseHero'
import ProjectCard from '../components/ProjectCard'
import { BHACKS_MOCKUP, HOMEWARD_MOCKUP, LUCE_MOCKUP } from '../config/projectImages'
// About 2x their size on screen (scripts/make-image-sizes.py).
import bendiLogo from '../assets/images/logos/bendi-logo-104.webp'
import buSparkLogo from '../assets/images/logos/bu-spark-104.webp'
import figmaLogo from '../assets/images/logos/figma-176.webp'
import bostonHacksLogo from '../assets/images/logos/bostonhacks-white-64.webp'
import { CENSE_PATH, isHiddenPath, SHOW_BENDI_CASE_STUDY } from '../config/hidden'
import { CASE_STUDIES_ID } from '../hooks/useWorkLinkHandler'
import styles from './Landing.module.css'

// Copy and order from the Figma "Landing — FINAL (A)" frame (516:798).
const FACTS = [
  { text: 'Product design intern @ Bendi Wellness' },
  { text: 'Graphic design + advertising, BU ’27' },
]

// Order and meta lines from the Figma "Landing — FINAL (A)" square grid.
const PROJECTS = [
  {
    title: 'Cense',
    description: 'Built the design system for a live web app that guides students to their first credit card.',
    meta: 'Product design · Design system · 2026',
    award: 'Innovation Award, BU Spark! Demo Day',
    href: CENSE_PATH,
    // The animated, cursor-reactive hero. Clicks anywhere on it open the case
    // study (it only listens for pointer movement).
    cover: (
      <CenseHero fill priority alt="Cense app on a phone: the first-month screen, two of three stars lit, switching from Card details to Next steps" />
    ),
  },
  {
    title: 'Immigration Enforcement Reporter',
    description:
      'Audited a civic mapping tool and rewrote its About section to close the gap between what users expected and what it offers.',
    meta: 'UX research · Content design · 2026',
    href: '/work/immigrationenforcementreporter',
    image: LUCE_MOCKUP,
    imageAlt: 'Immigration Enforcement Reporter mapping tool shown on a desktop monitor',
  },
  {
    title: 'Homeward Scoring Platform',
    description:
      'Turned a board game’s clunky Excel scoring sheet into a friendly tablet tool for players of every background.',
    meta: 'UX research · Design system · 2026',
    href: '/work/homeward',
    image: HOMEWARD_MOCKUP,
    imageAlt: 'Homeward scoring platform shown on a tablet',
  },
  {
    title: 'BostonHacks 2025',
    description:
      'Art directed a Frutiger Aero–inspired identity for BU’s largest student-run hackathon, across social, web and merch.',
    meta: 'Brand identity · Visual systems · 2025',
    href: '/work/bostonhacks',
    image: BHACKS_MOCKUP,
    imageAlt: 'BostonHacks 2025 brand shown on a laptop',
  },
]

// Bendi Wellness: no case study yet, so no link or image. Only added while
// it's switched on (src/config/hidden.js), so the production build leaves it out.
if (SHOW_BENDI_CASE_STUDY) {
  PROJECTS.push({
    title: 'Bendi Wellness',
    description: 'Product design for a prenatal yoga and wellness web app. Case study coming soon.',
    meta: 'Product design · Web app · 2026',
  })
}

// Projects whose page is switched off in src/config/hidden.js are left out.
const SHOWN_PROJECTS = PROJECTS.filter(({ href }) => !isHiddenPath(href))

const EXPERIENCE = [
  { name: 'Bendi Wellness', role: 'Product Design Intern', logo: 'bendi' },
  { name: 'BU Spark!', role: 'UX Design Intern', logo: 'spark' },
  { name: 'Figma', role: 'Campus Leader', logo: 'figma' },
  { name: 'BostonHacks', role: 'Co-Head of Design', logo: 'bostonhacks' },
]

function ExperienceLogo({ logo }) {
  // Already a circle with its own colours, so no backing circle.
  if (logo === 'bendi') return <img src={bendiLogo} alt="" className={styles.logo} width="52" height="52" loading="lazy" decoding="async" />
  if (logo === 'spark') return <img src={buSparkLogo} alt="" className={styles.logo} width="52" height="52" loading="lazy" decoding="async" />
  if (logo === 'figma') {
    // The PNG has white padding; Figma crops it by scaling to 166.75%.
    return (
      <span className={`${styles.logo} ${styles.logoFigma}`}>
        <img src={figmaLogo} alt="" loading="lazy" decoding="async" />
      </span>
    )
  }
  return (
    <span className={`${styles.logo} ${styles.logoBostonHacks}`}>
      <img src={bostonHacksLogo} alt="" loading="lazy" decoding="async" />
    </span>
  )
}

function Landing() {
  return (
    <>
      <main id="main" tabIndex={-1}>
        <IntroBar facts={FACTS}>
          Niki Taradash is a product designer who turns clunky, confusing tools into ones people&nbsp;trust.
        </IntroBar>

        {/* id="work" stays so old /#work links still land here; the nav's
            "Case studies" link targets the label (id="case-studies"). */}
        <section id="work" className={`container ${styles.work}`} aria-labelledby={CASE_STUDIES_ID}>
          <h2 id={CASE_STUDIES_ID} className={`${styles.workLabel} t-label`}>
            Case studies
          </h2>

          <div className={styles.grid}>
            {SHOWN_PROJECTS.map((project, i) => (
              <ProjectCard key={project.title} {...project} priority={i < 2} />
            ))}
          </div>
        </section>

        <section className={`container ${styles.experience}`} aria-labelledby="experience-heading">
          <div className={styles.experienceRow}>
            <h2 id="experience-heading" className={`${styles.experienceLabel} t-label`}>
              Where I’ve been
            </h2>
            <ul className={styles.experienceList}>
              {EXPERIENCE.map(({ name, role, logo }) => (
                <li key={name} className={styles.experienceItem}>
                  <ExperienceLogo logo={logo} />
                  <span className={styles.experienceText}>
                    <span className="t-ui">{name}</span>
                    <span className={`${styles.role} t-body-sm`}>{role}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

export default Landing
