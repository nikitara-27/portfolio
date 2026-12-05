import CaseStudyPage from '../components/caseStudy/CaseStudyPage'
import CenseHero from '../components/CenseHero'
import {
  BeforeAfter,
  Columns,
  HowMightWe,
  ImageText,
  Journey,
  Paragraph,
  PullQuote,
  Reflection,
} from '../components/caseStudy/blocks'
import luceMockup from '../assets/images/luce-mockup.jpg'
import styles from './CenseCaseStudy.module.css'

// Figma "Case study — Cense" (658:2319). Built through 04 Design system's
// "Why a galaxy? / Why Penny?"; the rest of that section and 05–07 come later.
// Localhost only for now (SHOW_CENSE_CASE_STUDY in src/config/hidden.js).

const IMG = '/assets/cense'
// Note: the file names are swapped against Figma. before-results.png is the
// new three-option results screen (journey step 3, Decision 2 "after") and
// journey-3.png is the original one-match screen (Decision 2 "before").
const RESULTS_NEW = `${IMG}/before-results.png`
const RESULTS_OLD = `${IMG}/journey-3.png`

// TODO: add the live web app's URL; until then "Try the web app" is plain text.
const WEB_APP_URL = ''

const META = [
  { label: 'Role', value: 'UX/ Product Designer' },
  { label: 'Team', value: '5 people · 2 designers, 3 developers' },
  { label: 'Timeline', value: 'Since Sept 2026' },
  { label: 'Tools', value: 'Figma (variables, components), Claude' },
  WEB_APP_URL
    ? { label: 'Links', value: 'Try the web app', href: WEB_APP_URL }
    : { label: 'Links', value: 'Try the web app →' },
  { label: 'Status', value: 'Live • In active development' },
]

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
    id: 'problem',
    title: 'Problem',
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
              text: 'Most finance apps help after you overspend. Almost nothing is there at the start, when habits form.',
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
              alt: 'Welcome screen: “Let’s make money make Cense!” with Penny the pig and a Let’s go button',
              label: 'Getting started',
            },
            {
              image: `${IMG}/journey-2.png`,
              alt: 'Find your first card: a short intro to the card quiz',
              label: 'Take the quiz',
            },
            {
              image: RESULTS_NEW,
              alt: 'Results: a top match and two other card options, each marked Likely fit or Stretch',
              label: 'See your matches',
            },
            {
              image: `${IMG}/journey-4.png`,
              alt: 'First-month plan: statement closing, first statement and payment due dates',
              label: 'Follow your first-month plan',
            },
            {
              image: `${IMG}/journey-5.png`,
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
              alt: 'Lo-fi first-month plan: a plain checklist of three actions under an approved-card box',
              label: 'Before · first-month checklist (lo-fi)',
              position: '50% 62%',
            },
            after: {
              // after-constellation.png is the Next steps tab (as in Figma);
              // after-constellation2.png is the Card details tab.
              image: `${IMG}/after-constellation.png`,
              alt: 'Card home: “Your first month: 2 of 3” over a constellation with two of three stars lit, then Next steps',
              label: 'After · constellation on Home',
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
              alt: 'Original results: one top match explained in detail, with another option listed below',
              label: 'Before · my original results screen',
            },
            after: {
              image: RESULTS_NEW,
              alt: 'New results: a top match and two other options, each with a fit label, yearly value and reason',
              label: 'After · three options, each explained',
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
    content: (
      <>
        <Paragraph>
          Katie and I built Cense’s design system in our team’s shared Figma file, so every screen, from the quiz to
          Ask Penny, pulls from the same colors, type and components.
        </Paragraph>
        <div className={styles.brand}>
          <ImageText
            title="Why a galaxy?"
            image={
              <span className={styles.paletteFrame}>
                <img
                  src={`${IMG}/colorpalette.png`}
                  alt="Cense color system: violet, light blue, indigo-black, deep navy and white, plus soft coral, amber flame and light green"
                  className={styles.palette}
                  loading="lazy"
                />
              </span>
            }
          >
            <p>
              Cense started out green, like most finance apps. Katie joked about a galaxy theme, I pitched it to the
              team, and it gave our colors a reason to exist while making money feel less serious.
            </p>
          </ImageText>
          <ImageText
            title="Why Penny?"
            image={
              <span className={styles.pennyFrame}>
                <img
                  src={`${IMG}/astronautpenny.png`}
                  alt="Penny, a pink pig in an astronaut suit and helmet"
                  className={styles.penny}
                  loading="lazy"
                />
              </span>
            }
          >
            <p>
              I came up with Penny, named for the alliteration, because learning from a friendly mascot is more fun
              than reading plain text. She’s now an astronaut and the face of Ask Penny.
            </p>
            <p>Penny illustrated by Mabelle, one of our developers.</p>
          </ImageText>
        </div>
      </>
    ),
  },
]

const NEXT = {
  href: '/work/immigrationenforcementreporter',
  title: 'Immigration Enforcement Reporter',
  shortDescription: 'Civic map UX audit',
  description: 'Audited a civic mapping tool and rewrote its About section to close a trust gap.',
  image: luceMockup,
}

function CenseCaseStudy() {
  return (
    <CaseStudyPage
      label="Cense"
      title="Built the design system for Cense, a live web app that guides students to their first credit card."
      meta={META}
      metaFit
      heroContent={
        <CenseHero
          fill
          alt="Cense app on a phone: the first-month screen, two of three stars lit, switching from Card details to Next steps"
        />
      }
      summary={SUMMARY}
      sections={SECTIONS}
      next={NEXT}
      accent="var(--accent-purple)"
      className={styles.page}
    />
  )
}

export default CenseCaseStudy
