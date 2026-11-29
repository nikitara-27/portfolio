import { useState } from 'react'
import FilterBar from '../components/FilterBar'
import Footer from '../components/Footer'
import IntroBar from '../components/IntroBar'
import ProjectCard from '../components/ProjectCard'
import homewardMockup from '../assets/images/homeward-mockup.jpg'
import luceMockup from '../assets/images/luce-mockup.jpg'
import bhacksMockup from '../assets/images/bhacks-mockup.jpg'
import buSparkLogo from '../assets/images/logos/bu-spark.png'
import figmaLogo from '../assets/images/logos/figma.png'
import bostonHacksLogo from '../assets/images/logos/bostonhacks-white.png'
import styles from './Landing.module.css'

// Copy and order from the Figma "Landing — FINAL (A)" frame (516:798).
const FACTS = [
  { text: 'Product design intern @ Bendi Wellness', color: 'var(--confetti-tomato)' },
  { text: 'Graphic design + advertising, BU ’27', color: 'var(--confetti-cobalt)' },
  { text: 'Open to new-grad roles', color: 'var(--confetti-green)' },
]

const PROJECTS = [
  {
    index: '01',
    title: 'Homeward Scoring Platform',
    description:
      'Turned a board game’s clunky Excel scoring sheet into a friendly tablet tool for players of every background.',
    tags: ['UX Research', 'Design System'],
    category: 'Product',
    href: '/work/homeward',
    image: homewardMockup,
    imageAlt: 'Homeward scoring platform shown on a tablet',
  },
  {
    index: '02',
    title: 'Immigration Enforcement Reporter',
    description:
      'Audited a civic mapping tool and rewrote its About section to close the gap between what users expected and what it offers.',
    tags: ['UX Research', 'Content Design'],
    category: 'Product',
    href: '/work/immigrationenforcementreporter',
    image: luceMockup,
    imageAlt: 'Immigration Enforcement Reporter mapping tool shown on a desktop monitor',
  },
  {
    index: '03',
    title: 'BostonHacks 2025',
    description:
      'Art directed a Frutiger Aero–inspired identity for BU’s largest student-run hackathon, across social, web and merch.',
    tags: ['Brand Identity', 'Visual Systems'],
    category: 'Brand',
    href: '/work/bostonhacks',
    image: bhacksMockup,
    imageAlt: 'BostonHacks 2025 brand shown on a laptop',
  },
  {
    // No case study yet, so no link or image.
    index: '04',
    title: 'Bendi Wellness',
    description: 'Product design for a prenatal yoga and wellness web app. Case study coming soon.',
    tags: ['Product Design', 'Web App'],
    category: 'Product',
  },
]

const FILTERS = ['All', 'Product', 'Brand']

const EXPERIENCE = [
  { name: 'BU Spark!', role: 'UX Design Intern', logo: 'spark' },
  { name: 'Figma', role: 'Campus Leader', logo: 'figma' },
  { name: 'BostonHacks', role: 'Co-Head of Design', logo: 'bostonhacks' },
]

function ExperienceLogo({ logo }) {
  if (logo === 'spark') return <img src={buSparkLogo} alt="" className={styles.logo} width="52" height="52" />
  if (logo === 'figma') {
    // The PNG has white padding; Figma crops it by scaling to 166.75%.
    return (
      <span className={`${styles.logo} ${styles.logoFigma}`}>
        <img src={figmaLogo} alt="" />
      </span>
    )
  }
  return (
    <span className={`${styles.logo} ${styles.logoBostonHacks}`}>
      <img src={bostonHacksLogo} alt="" />
    </span>
  )
}

function Landing() {
  const [filter, setFilter] = useState('All')
  const visible = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)

  return (
    <>
      <main id="main" tabIndex={-1}>
        <IntroBar facts={FACTS}>
          Niki Taradash is a product designer making calm, intentional products — with a little bit of whimsy.
        </IntroBar>

        {/* id="work": the nav/footer Work links scroll here. */}
        <section id="work" className={`container ${styles.work}`} aria-labelledby="work-heading">
          <FilterBar
            heading="Selected work"
            headingId="work-heading"
            count={visible.length}
            filters={FILTERS}
            selected={filter}
            onSelect={setFilter}
            label="Filter projects"
          />

          <div className={styles.grid}>
            {visible.map(({ category: _category, ...project }, i) => (
              <ProjectCard key={project.title} {...project} priority={i === 0} />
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
