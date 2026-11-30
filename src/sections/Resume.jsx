import Footer from '../components/Footer'
import Tag from '../components/Tag'
import { LINKEDIN_URL, RESUME_PDF_URL } from '../data/contact'
import { usePageCursor } from '../hooks/usePageCursor'
import styles from './Resume.module.css'

// Layout and copy from the Figma "Resume — web-native" frame (521:1349):
// Experience, Projects, Leadership, then Skills (grouped rows of tags).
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
          'Redesigned app onboarding end to end, prototyping flows in Figma and presenting design rationale to the CEO',
        ],
      },
      {
        org: 'Boston Police Index',
        role: 'UX Design Intern',
        dates: 'June 2026 – Present',
        bullets: [
          'Designing data visualization and storytelling concepts that turn raw police data tables into explorable insights',
        ],
      },
      {
        org: 'BU Law',
        role: 'UX Design Intern',
        dates: 'April 2026 – Present',
        bullets: [
          'Redesigned a data platform interface in Figma for legal professionals, clarifying visual hierarchy across dense records',
        ],
      },
    ],
  },
  {
    label: 'Projects',
    color: 'var(--confetti-green)',
    entries: [
      {
        org: 'Cense',
        role: 'UX Designer',
        dates: 'September 2026 – Present',
        bullets: [
          'Simplified a complex credit-card-matching quiz into a guided experience using journey maps and user flows',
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
        role: 'Campus Leader',
        dates: 'August 2026 – Present',
        bullets: ['Pitched BU’s inclusion to the program manager at Config; BU was selected as 1 of 16 new schools'],
      },
      {
        org: 'BostonHacks',
        role: 'Co-Head of Design',
        dates: 'February 2024 – Present',
        bullets: [
          'Built and maintain a design system for consistency across web, print, and social for a 300+ person hackathon',
        ],
      },
    ],
  },
]

const SKILLS = [
  { group: 'Tools', items: ['Figma', 'Illustrator', 'InDesign', 'After Effects'] },
  { group: 'AI & Code', items: ['Claude', 'Figma Make', 'HTML', 'CSS', 'JavaScript', 'R'] },
]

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
          <h1 className={`${styles.name} t-display`}>Resume</h1>
          <div className={styles.actions}>
            <a href={RESUME_PDF_URL} download className={`${styles.button} ${styles.buttonFilled} t-ui`}>
              Download PDF <span aria-hidden="true">↓</span>
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.button} ${styles.buttonOutline} t-ui`}
            >
              LinkedIn <span aria-hidden="true">↗</span>
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </div>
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
            <div className={styles.skills}>
              {SKILLS.map(({ group, items }) => (
                <div key={group} className={styles.skillRow}>
                  <h3 className={`${styles.skillGroup} t-h4`}>{group}</h3>
                  <ul className={styles.skillTags}>
                    {items.map((skill) => (
                      <li key={skill}>
                        <Tag>{skill}</Tag>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}

export default Resume
