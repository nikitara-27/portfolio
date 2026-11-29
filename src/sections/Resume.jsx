import Footer from '../components/Footer'
import Tag from '../components/Tag'
import { EMAIL, LINKEDIN_URL, RESUME_PDF_URL } from '../data/contact'
import { usePageCursor } from '../hooks/usePageCursor'
import styles from './Resume.module.css'

// Layout and copy from the Figma "Resume — web-native" frame (521:1349).
// Figma placeholders are filled from public/niki-taradash-resume.pdf; the
// one with no source (BU Spark!'s Boston Police Index bullet) is left out.
const SECTIONS = [
  {
    label: 'Experience',
    color: 'var(--confetti-tomato)',
    entries: [
      {
        org: 'Bendi Wellness',
        role: 'Product Design Intern',
        dates: 'September 2026 – Present',
        bullets: [
          'Owned visual identity and UI design for Bendi’s website and app, designing key components for a conversion-ready brand experience.',
        ],
      },
      {
        org: 'BU Spark!',
        role: 'UX Design Intern · Luce & Boston Police Index',
        dates: 'Fall 2026 – Present',
        bullets: [
          'Redesigned the Immigration Enforcement Reporter’s About section after analyzing 22 survey responses and auditing similar civic mapping tools.',
        ],
      },
      {
        org: 'Spark! UX Design X-Lab',
        role: 'UX Researcher + Designer · Homeward',
        dates: 'Spring 2026',
        bullets: [
          'Built the visual style guide and hi-fi prototype that turned an Excel scoring sheet into a tablet tool; ran user interviews with urban planning professionals.',
        ],
      },
    ],
  },
  {
    label: 'Leadership',
    color: 'var(--confetti-cobalt)',
    entries: [
      {
        org: 'Figma',
        role: 'Campus Leader, founding cohort',
        dates: '2026 – 2027',
        bullets: [
          'Advocated for BU’s inclusion in the Figma Campus Leader program by pitching it directly to the program’s manager at Config, ahead of BU’s selection as one of 16 institutions added this year.',
        ],
      },
      {
        org: 'BostonHacks',
        role: 'Co-Head of Design',
        dates: 'February 2024 – Present',
        bullets: [
          'Art directed the Frutiger Aero–inspired identity for BostonHacks 2025 across social, web and merch.',
        ],
      },
    ],
  },
  {
    label: 'Education',
    color: 'var(--confetti-green)',
    entries: [
      { org: 'Boston University', role: 'Graphic Design + Advertising, dual degree', dates: 'Expected May 2027' },
    ],
  },
]

const SKILLS = ['Figma', 'Prototyping', 'User research', 'Design systems', 'Visual + brand design', 'Adobe CC', 'HTML/CSS']

function SectionLabel({ children, color, id }) {
  return (
    <h2 id={id} className={`${styles.label} t-label`}>
      <span className={styles.labelDot} style={{ background: color }} aria-hidden="true" />
      {children}
    </h2>
  )
}

function Entry({ org, role, dates, bullets = [] }) {
  return (
    <article className={styles.entry}>
      <div className={styles.entryHead}>
        <h3 className={styles.entryTitle}>
          <span className="t-h3">{org}</span>
          <span className={`${styles.role} t-body`}>{role}</span>
        </h3>
        <p className={`${styles.dates} t-body-sm`}>{dates}</p>
      </div>
      {bullets.length > 0 && (
        <ul className={styles.bullets}>
          {bullets.map((text) => (
            <li key={text} className={styles.bullet}>
              <span className={styles.dash} aria-hidden="true">
                —
              </span>
              <span className={styles.bulletText}>{text}</span>
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}

function Resume() {
  usePageCursor('dot')
  return (
    <>
      <main id="main" tabIndex={-1}>
        <header className={`container ${styles.header}`}>
          <div className={styles.identity}>
            <h1 className={`${styles.name} t-display`}>Niki Taradash</h1>
            <p className={`${styles.contact} t-ui`}>
              <span>Product designer</span>
              <span>Boston, MA</span>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <span>nikitaradash.com</span>
              <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </p>
          </div>
          <a href={RESUME_PDF_URL} download className={`${styles.download} t-ui`}>
            Download PDF <span aria-hidden="true">↓</span>
          </a>
        </header>

        <div className={`container ${styles.body}`}>
          {SECTIONS.map(({ label, color, entries }) => (
            <section key={label} className={styles.section} aria-labelledby={`resume-${label}`}>
              <SectionLabel id={`resume-${label}`} color={color}>
                {label}
              </SectionLabel>
              <div className={styles.entries}>
                {entries.map((entry) => (
                  <Entry key={entry.org} {...entry} />
                ))}
              </div>
            </section>
          ))}

          <section className={styles.section} aria-labelledby="resume-skills">
            <SectionLabel id="resume-skills" color="var(--confetti-pink)">
              Skills
            </SectionLabel>
            <ul className={styles.skills}>
              {SKILLS.map((skill) => (
                <li key={skill}>
                  <Tag>{skill}</Tag>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}

export default Resume
