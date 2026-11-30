import CaseStudyPage from '../components/caseStudy/CaseStudyPage'
import { HowMightWe, Media, MediaPair, Paragraph, Phases, Reflection, TagList } from '../components/caseStudy/blocks'
import heroImage from '../assets/images/homeward-mockup-2.jpg'
import luceMockup from '../assets/images/luce-mockup.jpg'

// Copy and structure from the Figma "Case study Homeward" frame (612:10279).
// The phase artifacts have no images yet, so they show the placeholder.

// Served from /public so the large files stay out of the JS bundle graph.
const INTRO_VIDEO = '/videos/homeward-intro-animation.mov'
const DISRUPTOR_VIDEO = '/videos/homeward-disruptor-cards.mp4'
const GOAL_SET_VIDEO = '/videos/homeward-goal-set.mp4'
const POP_UP_VIDEO = '/videos/homeward-pop-up.mov'

const PROTOTYPE_URL =
  'https://www.figma.com/proto/o7FnSPA2ei6u475b1pb194/ULI--Homeward-Wireframes?node-id=2383-1793&p=f&viewport=199%2C138%2C0.07&t=Xe2Z10Ep16Q5XvWU-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=2383%3A1771&page-id=2383%3A543'

const META = [
  { label: 'Role', value: 'UX Researcher, UX Designer' },
  { label: 'Team', value: '4 people' },
  { label: 'Timeline', value: 'Spring 2026' },
  { label: 'Context', value: 'Spark! UX Design X-Lab' },
  { label: 'Links', value: 'Figma prototype', href: PROTOTYPE_URL },
]

const SECTIONS = [
  {
    id: 'context',
    title: 'Context',
    content: (
      <Paragraph>
        Homeward is a physical board game created by ULI to help people visualize urban planning. It’s played
        everywhere from professional planning conferences to open town meetings, often by people new to planning or to
        technology. Its Excel-based scoring tool didn’t account for that range.
      </Paragraph>
    ),
  },
  {
    id: 'problem',
    title: 'The problem',
    content: (
      <>
        <Paragraph>
          The scoring system relied on a clunky spreadsheet that slowed gameplay and frustrated players. They struggled
          to navigate formulas and track their progress.
        </Paragraph>
        <HowMightWe>How can we create an intuitive experience for users of all ages and backgrounds?</HowMightWe>
      </>
    ),
  },
  {
    id: 'role',
    title: 'My role',
    content: (
      <>
        <TagList tags={['UX/UI Design', 'Design System', 'Brand Identity', 'Figma Prototyping']} />
        <Paragraph>
          I was the only designer on a team of computer science and data science students. I owned the design system,
          visual style guide and hi-fi wireframes, ran a user interview, and helped map the user flow.
        </Paragraph>
      </>
    ),
  },
  {
    id: 'process',
    title: 'Process',
    content: (
      <>
        <Paragraph>
          A three-phase research plan to understand the current experience and find opportunities.
        </Paragraph>
        <Phases
          phases={[
            { title: 'Survey analysis', text: 'Reviewed feedback forms from past players to spot patterns.' },
            {
              title: 'User interviews',
              text: 'Talked with 2 urban development professionals about the Excel pain points.',
            },
            { title: 'User personas', text: 'Turned findings into two personas for our primary audiences.' },
          ]}
        />
      </>
    ),
  },
  {
    id: 'final-product',
    title: 'Final product',
    content: (
      <>
        <Media
          video={INTRO_VIDEO}
          alt="The scoring tool’s animated introduction"
          caption="An animated introduction welcomes players into the game."
        />
        <Media
          video={DISRUPTOR_VIDEO}
          alt="Disruptor Cards in the scoring tool"
          caption="Cards and labels mirror the board game’s language, so the two feel like one experience."
        />
        <MediaPair
          items={[
            { video: GOAL_SET_VIDEO, alt: 'Setting a goal in the scoring tool' },
            { video: POP_UP_VIDEO, alt: 'A pop-up guiding players back to the board' },
          ]}
        />
      </>
    ),
  },
  {
    id: 'reflection',
    title: 'Reflection',
    content: (
      <Reflection
        items={[
          {
            title: 'Client alignment',
            text: 'Our client wanted players focused on the physical board, so we added pop-ups that guide them back to the game at key moments.',
          },
          {
            title: 'Design leadership',
            text: 'As the only designer, I pushed for a teal header on Disruptor Cards to signal their role — and explained the reasoning when it was flagged as inconsistent.',
          },
        ]}
      />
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

function HomewardCaseStudy() {
  return (
    <CaseStudyPage
      label="Homeward"
      title="Redesigned a board game’s clunky Excel scoring sheet into a friendly tablet tool for players of every background."
      meta={META}
      hero={{ src: heroImage, alt: 'Homeward’s scoring tool shown on a tablet' }}
      sections={SECTIONS}
      next={NEXT}
    />
  )
}

export default HomewardCaseStudy
