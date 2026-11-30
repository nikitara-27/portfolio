import CaseStudyPage from '../components/caseStudy/CaseStudyPage'
import { Callout, HowMightWe, Media, MediaPair, Paragraph, Stat, TagList } from '../components/caseStudy/blocks'
import heroImage from '../assets/images/luce-mockup.jpg'
import auditSnippetImage from '../assets/images/luce-audit-snippet.png'
import aboutBeforeImage from '../assets/images/luce-about-before.png'
import aboutAfterImage from '../assets/images/luce-about-after.png'
import bhacksMockup from '../assets/images/bhacks-mockup.jpg'

// Existing copy and media, arranged in the case study template's section
// order. The project is still in progress, so the last two sections are
// Current progress and Next steps rather than Final product and Reflection.

const META = [
  { label: 'Role', value: 'UX Designer' },
  { label: 'Team', value: '8 people' },
  { label: 'Timeline', value: 'In progress' },
  { label: 'Context', value: 'Boston University Law and LUCE' },
  { label: 'Links', value: 'Live beta site', href: 'https://icewatchma.org' },
]

const SECTIONS = [
  {
    id: 'context',
    title: 'Context',
    content: (
      <>
        <Paragraph>
          The Immigration Enforcement Reporter is an educational and archival resource built in partnership with the
          Boston University of Law Immigrants’ Rights and Human Trafficking Clinic and LUCE to document verified ICE
          activity over time. The purpose is to improve transparency around ICE enforcement activity in Massachusetts.
        </Paragraph>
        <Paragraph>
          I’ve <strong>analyzed user feedback,</strong> <strong>conducted a competitor audit,</strong> and{' '}
          <strong>clarified the About section.</strong> As the sole designer on the project, I stepped in after the
          previous designer’s departure, using research to prioritize where the product needed the most clarity.
        </Paragraph>
      </>
    ),
  },
  {
    id: 'problem',
    title: 'The problem',
    content: (
      <>
        <Paragraph>
          After receiving user feedback on the beta site, we realized there was a gap between our tool’s purpose and
          our users’ expectations. The interactive map was built as an educational tool that archives data and shows
          ICE activity in Massachusetts over time, but users expected real-time updates, a platform showing active ICE
          involvement as it happened.
        </Paragraph>
        <HowMightWe>
          How can we clarify the tool’s purpose to close the gap between what it offers and what users expect?
        </HowMightWe>
      </>
    ),
  },
  {
    id: 'role',
    title: 'My role',
    content: (
      <>
        <TagList tags={['UX Research', 'UX Design', 'Competitive Analysis', 'Figma']} />
        <Paragraph>
          As the sole designer, I stepped into this project after the site’s core design had already been established.
          My role is to carry that design work forward, using ongoing user feedback to guide future design decisions,
          and refining the experience as new needs emerge.
        </Paragraph>
        <Paragraph>
          Since design isn’t the rest of the team’s focus, they often come to me for visual direction, from small
          styling questions to bigger decisions about how the site should look and feel.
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
          First, to understand the problem, I analyzed 22 survey responses to user feedback on our live beta site.
          Alongside this, I conducted a competitor audit of similar civic mapping and reporting tools, looking at how
          other platforms communicated their data’s purpose and scope to users.
        </Paragraph>
        <Media
          image={auditSnippetImage}
          alt="Competitor audit table comparing the Immigration Enforcement Reporter to similar civic mapping and reporting tools"
          aspectRatio="1774 / 448"
          bordered
        />
        <Stat value="45%">
          of respondents expected the Immigration Enforcement Reporter to function as a live, real-time resource for
          impacted communities.
        </Stat>
        <Paragraph>
          Paired with the competitor audit, it became clear our data was framed as archival and educational, but
          nothing on the site told users that outright, leaving room for assumptions with real stakes.
        </Paragraph>
        <Paragraph>
          To address this, I redesigned the site’s About section, rewriting the copy and restructuring the layout to
          state plainly, right away, what the data is and isn’t. Instead of leaving users to infer the tool’s purpose
          from the map itself, the About section now does that work directly.
        </Paragraph>
      </>
    ),
  },
  {
    id: 'current-progress',
    title: 'Current progress',
    content: (
      <>
        <Paragraph>
          I rewrote the copy to state the tool’s purpose and target audience, and restructured the layout so that the
          explanation is clear, rather than something users had to dig for.
        </Paragraph>
        <MediaPair
          items={[
            {
              image: aboutBeforeImage,
              alt: 'The About page before the redesign',
              aspectRatio: '3024 / 1964',
              bordered: true,
              caption: 'Before',
            },
            {
              image: aboutAfterImage,
              alt: 'The About page after the redesign',
              aspectRatio: '3024 / 6152',
              bordered: true,
              caption: 'After',
            },
          ]}
        />
      </>
    ),
  },
  {
    id: 'next-steps',
    title: 'Next steps',
    content: (
      <Callout>
        With the About section addressing the trust and clarity gap, my next focus is bringing LUCE’s brand identity
        into the rest of the site. This aligns the visual language with the organization behind the tool.
      </Callout>
    ),
  },
]

const NEXT = {
  href: '/work/bostonhacks',
  title: 'BostonHacks 2025',
  shortDescription: 'Hackathon brand identity',
  description: 'Art directed a Frutiger Aero–inspired identity for BU’s largest student-run hackathon, across social, web and merch.',
  image: bhacksMockup,
}

function ImmigrationEnforcementReporterCaseStudy() {
  return (
    <CaseStudyPage
      label="Immigration Enforcement Reporter"
      title="Auditing and clarifying trust in an existing civic mapping tool."
      meta={META}
      hero={{ src: heroImage, alt: 'Immigration Enforcement Reporter mapping tool shown on a desktop monitor' }}
      sections={SECTIONS}
      next={NEXT}
    />
  )
}

export default ImmigrationEnforcementReporterCaseStudy
