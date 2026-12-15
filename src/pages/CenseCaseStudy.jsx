import CaseStudyPage from '../components/caseStudy/CaseStudyPage'
import pageStyles from '../components/caseStudy/CaseStudyPage.module.css'
import blockStyles from '../components/caseStudy/blocks.module.css'
import censeStyles from '../components/cense/cense.module.css'
import { useReveal } from '../hooks/useReveal'
import CenseHero from '../components/CenseHero'
import {
  BeforeAfter,
  BigStats,
  Callout,
  Columns,
  ExternalLink,
  HowMightWe,
  Journey,
  Media,
  Paragraph,
  PullQuote,
  Reflection,
} from '../components/caseStudy/blocks'
import BrandMoments from '../components/cense/BrandMoments'
import { DemoPhoneNote } from '../components/cense/DemoPhone'
import FlowPhone from '../components/cense/FlowPhone'
import TabbedPhone from '../components/cense/TabbedPhone'
import styles from './CenseCaseStudy.module.css'
import { nextProject } from '../config/nextProjects'
import { sized } from '../lib/images'
import { CENSE_PATH } from '../config/hidden'

// Figma "Case study — Cense" (658:2319): 01 Impact through 05 Design system, plus 06 Demo Day.
// "The system in use" and "Reflection" are hidden in Figma for now; add them
// to SECTIONS when they're ready.
// Localhost only for now (SHOW_CENSE_CASE_STUDY in src/config/hidden.js).

const IMG = '/assets/cense'
// Note: the file names are swapped against Figma. before-results.png is the
// new three-option results screen (journey step 3, Decision 2 "after") and
// journey-3.png is the original one-match screen (Decision 2 "before").
const RESULTS_NEW = `${IMG}/before-results.png`
const RESULTS_OLD = `${IMG}/journey-3.png`

// Smaller copies for the page (scripts/make-image-sizes.py); the lightbox
// opens the originals above. Phone screenshots: 280px wide on phones, 480px
// elsewhere.
const SIZED = `${IMG}/sized`
const thumb = (name) => ({ phone: `${SIZED}/${name}-280.webp`, src: `${SIZED}/${name}-480.webp` })

// The live web app.
const WEB_APP_URL = 'https://www.censefinance.com'

const META = [
  { label: 'Role', value: 'UX/ Product Designer' },
  {
    label: 'Team',
    value: (
      <>
        Niki, Katie (design)
        <br />
        Ben, Yunho, Mabelle (development)
      </>
    ),
  },
  { label: 'Timeline', value: 'Since Sept 2026' },
  { label: 'Tools', value: 'Figma (variables, components), Claude' },
  WEB_APP_URL
    ? { label: 'Link', value: 'Try the web app', href: WEB_APP_URL }
    : { label: 'Link', value: 'Try the web app →' },
  { label: 'Status', value: 'Live • In active development' },
]

// The summary strip under the hero (Problem / What I did / Result) is hidden
// for now (hidden in Figma too): set to true to bring it back.
const SHOW_SUMMARY = false

const SUMMARY = [
  {
    label: 'Problem',
    text: 'Credit card advice is scattered, full of ads and conflicting opinions, so first-timers don’t know which card fits them or what to do next.',
  },
  {
    label: 'What I did',
    text: 'Led the design direction and co-built the system: type, components, usage rules.',
  },
  {
    label: 'Result',
    text: 'All 6 students we tested with got a personalized card recommendation, and most called the experience easy to use.',
  },
]

function Decision({ label, quote, cite, beforeAfter, children, weighed }) {
  return (
    <div className={styles.decision}>
      <h3 className={`${styles.decisionLabel} t-body-sm`}>{label}</h3>
      <PullQuote cite={cite} size="md">
        {quote}
      </PullQuote>
      <BeforeAfter {...beforeAfter} />
      <Paragraph>{children}</Paragraph>
      <Paragraph>
        <strong>What we weighed:</strong> {weighed}
      </Paragraph>
    </div>
  )
}

const SECTIONS = [
  {
    id: 'impact',
    title: 'Impact',
    content: (
      <>
        <Paragraph>
          Cense won the Innovation Award at BU Spark! Demo Day. It went live this fall on the design system Katie and I
          built, and every student we tested it with got a card match.
        </Paragraph>
        <BigStats
          countUp
          items={[
            { value: '100%', text: 'of testers got a personalized match' },
            { value: '18', text: 'components used across our screens, each with documented states' },
            { value: 'Live', text: 'and the team keeps building from the system after handoff' },
          ]}
        />
        <PullQuote cite="— A tester in our second round, on the galaxy theme">
          “Subtle, present, but not heavy-handed.”
        </PullQuote>
      </>
    ),
  },
  {
    id: 'problem',
    title: 'Problem',
    navTitle: 'The problem',
    content: (
      <>
        <Paragraph>
          Through our team’s interviews with first-gen and low-income students, new grads, and young adults interested
          in personal finance, we kept hearing the same feeling: <strong>fear.</strong>
        </Paragraph>
        <Columns
          items={[
            {
              title: 'Fear',
              text: 'Students don’t know how to get a first card, build credit, or grow their money, and most have little help from family.',
            },
            {
              title: 'Too much noise',
              text: 'Influencers, “experts,” apps and paid courses compete for attention, and it’s hard to tell what fits a student’s situation.',
            },
            {
              title: 'Apps show up too late',
              text: 'Apps like Rocket Money help after you’ve already spent. Almost nothing is there at the start, when habits form.',
            },
          ]}
        />
        <PullQuote
          question="“Do you ever feel anxious or overwhelmed about money?”"
          cite="— BU Junior, before getting her first credit card"
        >
          “Yeah, all the time.”
        </PullQuote>
        <HowMightWe label={null}>How might we help students build confident, healthy money habits from day one?</HowMightWe>
      </>
    ),
  },
  {
    id: 'research',
    title: 'Research',
    content: (
      <>
        <Paragraph>
          We interviewed 10 students before building, then tested the live app with students in two rounds.
        </Paragraph>
        <Columns
          items={[
            { value: '10', text: 'need interviews before building' },
            { value: '10', text: 'usability sessions in 2 rounds' },
            { value: '60+', text: 'issues logged and ranked' },
          ]}
        />
        <Journey
          steps={[
            {
              image: `${IMG}/journey-1.png`,
              thumb: thumb('journey-1'),
              alt: 'Welcome screen: “Let’s make money make Cense!” with Penny the pig and a Let’s go button',
              label: 'Getting started',
            },
            {
              image: `${IMG}/journey-2.png`,
              thumb: thumb('journey-2'),
              alt: 'Find your first card: a short intro to the card quiz',
              label: 'Take the quiz',
            },
            {
              image: RESULTS_NEW,
              thumb: thumb('before-results'),
              alt: 'Results: a top match and two other card options, each marked Likely fit or Stretch',
              label: 'See your matches',
            },
            {
              image: `${IMG}/journey-4.png`,
              thumb: thumb('journey-4'),
              alt: 'First-month plan: statement closing, first statement and payment due dates',
              label: 'Follow your first-month plan',
            },
            {
              image: `${IMG}/journey-5.png`,
              thumb: thumb('journey-5'),
              alt: 'Learn tab: Ask Penny chat with suggested questions and a Credit basics constellation',
              label: 'Ask Penny a question',
            },
          ]}
          caption="We also tested what happens if a student is turned down: a step-by-step plan to build credit and reapply."
        />
        <Reflection
          items={[
            {
              title: 'What worked',
              text: 'The quiz and first-month plan felt clear and easy. Most ease ratings were 6 or 7 out of 7.',
            },
            {
              title: 'Where people got stuck',
              text: '7 of 10 needed a nudge between steps: after linking a bank, after results, and after approval.',
            },
            {
              title: 'What it meant for the system',
              text: 'Some components needed to explain themselves. 3 of 10 didn’t know what the stars meant.',
            },
          ]}
        />
      </>
    ),
  },
  {
    id: 'design-decisions',
    title: 'Design decisions',
    content: (
      <>
        <Paragraph>Two unique design choices made for Cense, and how I approached them</Paragraph>
        <Decision
          label="Decision 1 · Using the galaxy theme with intention"
          quote="“Where does the theme actually make sense, instead of adding it just to add it?”"
          cite="— A question my design teammate Katie and I asked while brainstorming"
          beforeAfter={{
            before: {
              image: `${IMG}/before-checklist.png`,
              thumb: thumb('before-checklist'),
              alt: 'Lo-fi first-month plan: a plain checklist of three actions under an approved-card box',
              label: 'Before · first-month checklist (lo-fi)',
              position: '50% 62%',
            },
            after: {
              // Switches tabs by itself; click to explore it larger.
              content: <TabbedPhone />,
              label: 'After · constellation on Home',
              note: <DemoPhoneNote />,
            },
          }}
          weighed="Duolingo-style streaks punish a missed day. Stars only light up, so progress never feels like falling behind."
        >
          Until then, the galaxy theme only showed up in our colors, our astronaut pig Penny, and decorative stars. I
          suggested turning those stars into a constellation that lights up as students reach their goals, so the stars
          actually meant something. I designed it as a reusable component, with lit, next and empty states in 3- and
          5-star sets. Now it shows up across our goal and progress flows.
        </Decision>
        <Decision
          label="Decision 2 · Results you can compare"
          quote="“It says why this card is great, but not why it would be good for me.”"
          cite="— A tester in our first round"
          beforeAfter={{
            before: {
              image: RESULTS_OLD,
              thumb: thumb('journey-3'),
              alt: 'Original results: one top match explained in detail, with another option listed below',
              label: 'Before · my original results screen',
            },
            after: {
              // Clickable: Compare side by side and the top match card.
              content: <FlowPhone />,
              label: 'After · three options, each explained',
              note: <DemoPhoneNote />,
            },
          }}
          weighed="more options means more to read, so we kept the details on the card page and added a compare view."
        >
          My first results screen explained only the top match. Testers wanted to compare, so each one shows if it’s a
          likely fit, roughly what it’s worth in a year, and why it fits them.
        </Decision>
      </>
    ),
  },
  {
    id: 'design-system',
    title: 'Design system',
    // The heading, intro and galaxy / Penny block stick together.
    content: ({ heading }) => (
      <>
        <BrandMoments
          heading={heading}
          intro={
            <Paragraph>
              Katie and I built Cense’s design system in our team’s shared Figma file, so every screen, from the quiz
              to Ask Penny, pulls from the same colors, type and components.
            </Paragraph>
          }
        />
        <Media
          image={`${IMG}/design-system-overview.png`}
          picture={sized([`${SIZED}/design-system-overview-720.webp`, 720], [`${SIZED}/design-system-overview-1600.webp`, 1600])}
          sizes="(max-width: 959px) calc(100vw - 40px), 900px"
          alt="Cense’s Design System page in Figma: the color system, typography, icons and components, side by side"
          aspectRatio="1800 / 1162"
          bordered
          zoom="Our Design System page in Figma: color, type, icons and components."
          caption="Our Design System page in Figma: color, type, icons and components. Click to expand."
        />
        <Columns
          items={[
            {
              title: 'Color',
              text: 'We picked colors that fit our galaxy theme with enough range that the app never feels flat, then set opacities for each so every screen stays consistent.',
            },
            {
              title: 'Type',
              text: 'Three typefaces, each with a job. We chose Unbounded, a thicker, wider face, for numbers, since they’re what most needs to be clear in a finance app.',
            },
            {
              title: 'Components',
              text: '18 used across our screens, including our own Star and Constellation, each with every state built in.',
            },
          ]}
        />
        <Callout title="Developer handoff">
          We met every week to plan what each of us would work on. In our shared Figma file, every screen moved through
          three pages: one for designs that needed review, one for designs the team approved, and one for screens the
          developers had put into production. That way, the developers always knew which screens were ready to build.
        </Callout>
      </>
    ),
  },
  {
    id: 'demo-day',
    title: 'Demo Day',
    content: (
      <>
        <Paragraph>
          We presented Cense at BU Spark! Demo Day alongside 50+ student projects. It was one of two projects to win an
          award: the Innovation Award.
        </Paragraph>
        {/* Team photo: phones get the 720 copy. Not zoomable. */}
        <Media
          image={`${SIZED}/team-demo-day-1800.webp`}
          picture={sized(
            [`${SIZED}/team-demo-day-720.webp`, 720],
            [`${SIZED}/team-demo-day-1200.webp`, 1200],
            [`${SIZED}/team-demo-day-1800.webp`, 1800],
          )}
          sizes="(max-width: 959px) calc(100vw - 40px), 900px"
          alt="The five members of the Cense team together at BU Spark! Demo Day."
          aspectRatio="4 / 3"
          caption="Our team at Demo Day: Ben, Yunho, Mabelle, Katie and me."
        />
        {/* Poster: phones get the 720 copy; the lightbox opens the 2400 one so its text is readable. */}
        <Media
          image={`${SIZED}/demo-day-poster-2400.webp`}
          picture={sized([`${SIZED}/demo-day-poster-720.webp`, 720], [`${SIZED}/demo-day-poster-1800.webp`, 1800])}
          sizes="(max-width: 959px) calc(100vw - 40px), 900px"
          alt="Cense Demo Day poster: the problem, our solution, our journey from interviews to Demo Day, the app screens, who it’s for, our ethics, the team and tech stack."
          aspectRatio="16 / 9"
          bordered
          zoom="Our Demo Day poster, built with the Cense design system."
          caption="Our Demo Day poster, built with the Cense design system: the same colors, type, Penny and constellation."
        />
        <ExternalLink href="https://www.bu.edu/spark/2026/12/11/demo-day-fall-2026/">
          Read the BU Spark! Demo Day recap
        </ExternalLink>
      </>
    ),
  },
]


// Scroll reveal (useReveal): the case study column's text, quotes, rows and
// images. Not the header or hero (on screen at once), the sticky journey and
// galaxy / Penny scenes, or the autoplay phones: they have their own motion.
const b = (name) => `.${blockStyles[name]}`
const REVEAL = {
  root: `.${pageStyles.column}`,
  blocks: [
    `.${pageStyles.sectionHeading}`,
    b('paragraph'),
    b('pullQuote'),
    b('hmw'),
    b('callout'),
    b('media'),
    b('reflectionRow'),
    `${b('journeyFigure')} > figcaption`,
    `${b('baItem')}:not(:has([data-demo]))`,
    `.${styles.decisionLabel}`,
  ].join(', '),
  groups: [b('columns'), b('bigStats')].join(', '),
  exclude: [b('journeyTrack'), b('journeyRowWrap'), `.${censeStyles.brandScroll}`, `.${censeStyles.brandStack}`, '[data-demo]'].join(', '),
}

function CenseCaseStudy() {
  useReveal(REVEAL)
  return (
    <CaseStudyPage
      label="Cense"
      title="Built the design system for Cense, a live web app that guides students to their first credit card."
      meta={META}
      metaFit
      heroContent={
        <CenseHero
          fill
          frame="page"
          priority
          alt="Cense app on a phone: the first-month screen, two of three stars lit, switching from Card details to Next steps"
        />
      }
      summary={SHOW_SUMMARY ? SUMMARY : undefined}
      sections={SECTIONS}
      next={nextProject(CENSE_PATH)}
      className={styles.page}
    />
  )
}

export default CenseCaseStudy
