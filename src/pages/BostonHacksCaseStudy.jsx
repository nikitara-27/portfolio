import CaseStudyPage from '../components/caseStudy/CaseStudyPage'
import { Media, MediaGrid, MediaPair, Paragraph, Reflection, Subheading, TagList } from '../components/caseStudy/blocks'
import heroImage from '../assets/images/bhacks-mockup-2.jpg'
import moodboardImage from '../assets/images/bhacks-moodboard.jpg'
import colorPaletteImage from '../assets/images/bhacks-color-palette.png'
import lanyardPhoto from '../assets/images/bhacks-lanyard-photo.jpg'
import badgeFront from '../assets/images/bhacks-badge-front.jpg'
import badgeBack from '../assets/images/bhacks-badge-back.jpg'
import ig1 from '../assets/images/bhacks-ig-1.jpeg'
import ig2 from '../assets/images/bhacks-ig-2.jpeg'
import ig3 from '../assets/images/bhacks-ig-3.jpeg'
import ig4 from '../assets/images/bhacks-ig-4.jpeg'
import ig5 from '../assets/images/bhacks-ig-5.jpeg'
import ig6 from '../assets/images/bhacks-ig-6.jpeg'
import homewardMockup from '../assets/images/homeward-mockup.jpg'

// Existing BostonHacks copy and media, arranged in the case study template's
// section order (Context, My role, Process, Final product, Reflection).

// Served from /public so the large files stay out of the JS bundle graph.
const LANDING_DEMO = '/videos/bhacks-landing-demo.mov'
const TRACKS_DEMO = '/videos/bhacks-tracks-demo.mov'

// The recordings have black bars baked in (3164 × 2062 frame, 111px sides,
// 76px top, ~145px bottom); these crops push the bars outside the frame.
const LANDING_CROP = { contentAspectRatio: '2942 / 1842', scale: 107.546, left: 3.773, top: 4.126 }
const TRACKS_CROP = { contentAspectRatio: '2942 / 1840', scale: 107.546, left: 3.773, top: 4.13 }

// Newest first, as on the real Instagram grid.
const INSTAGRAM_POSTS = [
  { image: ig1, alt: 'BostonHacks Instagram post: Results Are Out' },
  { image: ig2, alt: 'BostonHacks Instagram post: Track 1, Upgrade.exe' },
  { image: ig3, alt: 'BostonHacks Instagram post: Track 2, Protecting N00bs' },
  { image: ig4, alt: 'BostonHacks Instagram post: Track 3, Make Fetch Happen' },
  { image: ig5, alt: 'BostonHacks Instagram post: One Week Left to Apply' },
  { image: ig6, alt: 'BostonHacks Instagram post: Applications Are Live' },
]

const META = [
  { label: 'Role', value: 'Design Team Member' },
  { label: 'Team', value: '6 people' },
  { label: 'Timeline', value: 'Spring 2025 – Fall 2025' },
  { label: 'Context', value: 'BostonHacks' },
  { label: 'Links', value: 'BostonHacks.org', href: 'https://bostonhacks.org' },
]

const SECTIONS = [
  {
    id: 'context',
    title: 'Context',
    content: (
      <>
        <Paragraph>
          BostonHacks is an on-campus organization that leads Boston University’s largest annual, student-run
          hackathon each fall.
        </Paragraph>
        <Paragraph>
          I <strong>pitched a Frutiger Aero-inspired aesthetic,</strong> characterized by glassy textures, sunny
          landscapes, and nostalgic Y2K culture, which was{' '}
          <strong>selected to guide the event’s brand direction.</strong>
        </Paragraph>
      </>
    ),
  },
  {
    id: 'role',
    title: 'My role',
    content: (
      <>
        <TagList tags={['Graphic Designer', 'Brand Identity', 'Design System', 'Figma Prototyping']} />
        <Paragraph>
          Every year, the design team is responsible for imagining the theme for the hackathon. For the 2025
          hackathon, my proposed theme, mood board, and color palette was selected as the brand identity.
        </Paragraph>
        <Paragraph>
          As a team, <strong>we designed the landing page,</strong> the first touch point as applicants apply to the
          hackathon. Additionally, <strong>I designed social media posts, Instagram stories, and a marketing
          package.</strong>
        </Paragraph>
        <Subheading>Visual style guide</Subheading>
        <MediaPair
          items={[
            { image: moodboardImage, alt: 'BostonHacks 2025 mood board', aspectRatio: '45 / 32' },
            { image: colorPaletteImage, alt: 'BostonHacks 2025 color palette swatches', aspectRatio: '45 / 32' },
          ]}
        />
      </>
    ),
  },
  {
    id: 'process',
    title: 'Process',
    content: (
      <>
        <Paragraph>
          During an organization-wide meeting, we landed on the theme Y2K for our 2025 hackathon. From there, each
          member of the design team created a mood board and color palette to be presented in front of the whole
          organization.
        </Paragraph>
        <Paragraph>
          When creating my mood board, I was inspired by Frutiger Aero, and incorporated the blue sky and rolling hills
          desktop image, lots of blue, the windows logo, and underwater imagery. I then picked out repeating colors to
          create my color palette. In the end, the mood board and color palette I created was chosen as the visual
          direction for our hackathon.
        </Paragraph>
        <Paragraph>
          Next, we created graphic assets and choose the typography that would be used throughout the year for the
          marketing and design materials. We then individually created a draft of the landing web-page wireframe and
          the design team voted on the best one. In pairs, we then refined the chosen wireframe, by envisioning
          interactive features and adding design choices from our own that didn’t make the cut, and voted again to
          land on the final version together.
        </Paragraph>
        <Paragraph>
          When it came to designing social media graphics, sponsorship material, and merchandise, because the graphic
          assets and typography was established, we were able to all design separately and take ownership of
          individual assignments but stay cohesive and on theme.
        </Paragraph>
      </>
    ),
  },
  {
    id: 'final-product',
    title: 'Final product',
    content: (
      <>
        <Paragraph>
          Our team worked cross functionally with the marketing and tech team to make sure the Frutiger Aero theme was
          consistently applied across all touch points of the hackathon.
        </Paragraph>
        <Media
          image={lanyardPhoto}
          alt="Attendee wearing a BostonHacks lanyard badge"
          aspectRatio="4 / 3"
          badge="AI content representation"
        />
        <MediaPair
          items={[
            { image: badgeFront, alt: 'BostonHacks lanyard badge design', aspectRatio: '977 / 1400' },
            {
              image: badgeBack,
              alt: 'Blank BostonHacks badge template with Name, School, and Role fields',
              aspectRatio: '977 / 1400',
            },
          ]}
          caption="Each attendee receives a lanyard."
        />
        <Media video={LANDING_DEMO} crop={LANDING_CROP} alt="Scrolling through the BostonHacks 2025 landing page" />
        <Media
          video={TRACKS_DEMO}
          crop={TRACKS_CROP}
          alt="The tracks section of the BostonHacks 2025 landing page"
          caption="Our landing webpage, where interested students can learn more about the hackathon, what the tracks are, who our sponsors are, and how to apply."
        />
        <MediaGrid items={INSTAGRAM_POSTS} aspectRatio="1206 / 1824" caption="A glimpse into our Instagram posts." />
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
            title: 'Design system',
            text: [
              'Having an established design system is important when it comes to designing with a team. Because our team laid out our design assets and agreed on specific typography, we were able to work seamlessly as a team and effectively create cohesive designs across all channels.',
              'Comparing this to other design teams that I’ve worked on that weren’t as organized, the difference was clear. Without a shared system in place, teams tend to spend more time going back and forth on small decisions or reconciling mismatched work. Having that foundation set from the start meant we could focus on the actual design work instead of re-litigating the basics every time.',
            ],
          },
          {
            title: 'Appreciation for design',
            text: [
              'During the 24 hour hackathon, attendees kept coming up to me and other organizers to compliment the theme for the hackathon. It was really memorable to have my team’s work recognized and appreciated by the hackers themselves.',
              'It reinforced the importance of organization and execution in design. A great idea can go completely unnoticed if it isn’t carried through well.',
            ],
          },
        ]}
      />
    ),
  },
]

const NEXT = {
  href: '/work/homeward',
  title: 'Homeward Scoring Platform',
  shortDescription: 'Urban planning game tool',
  description: 'Turned a board game’s clunky Excel scoring sheet into a friendly tablet tool for players of every background.',
  image: homewardMockup,
}

function BostonHacksCaseStudy() {
  return (
    <CaseStudyPage
      label="BostonHacks"
      title="Art directed the visual identity for BostonHacks 2025 — applied across social media, web, and event materials."
      meta={META}
      hero={{ src: heroImage, alt: 'BostonHacks 2025 brand direction shown on a laptop screen' }}
      sections={SECTIONS}
      next={NEXT}
    />
  )
}

export default BostonHacksCaseStudy
