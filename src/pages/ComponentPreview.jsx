import Nav, { MobileMenuPanel } from '../components/Nav'
import Footer from '../components/Footer'
import ProjectCard from '../components/ProjectCard'
import SectionHeader from '../components/SectionHeader'
import Tag from '../components/Tag'
import PlayGallery from '../components/PlayGallery'

// Dev-only (see App.jsx): every shared component and state on one page, laid
// out like the Figma "Components" frame (504:149) for side-by-side checks.
const preview = {
  paddingBlock: 48,
  display: 'grid',
  // minmax(0, …) so wide samples scroll in place instead of widening the page.
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: 56,
}
const row = { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 16 }
const caption = { color: 'var(--text-secondary)' }

// Sample pieces for previewing the Play gallery (the real list in
// src/data/playProjects.js is empty, so the Play page hides it).
const SAMPLE_PLAY_PROJECTS = [
  { title: 'Riso animation', description: 'Tsukimi bunnies, set to “Wishing”', category: 'Motion' },
  { title: 'French-fold zine', description: '11×17, horizontal fold', category: 'Print & Riso', link: '/play' },
  { title: 'Boston Marathon email', description: 'One World Strong sneaker launch', category: 'Campaigns' },
  { title: 'Bus equity', description: 'Who waits longest for the bus?', category: 'Data viz' },
  { title: 'Blueland', description: '45-second influencer video', category: 'Campaigns' },
]

// A 375px phone-sized frame. It pins the Mobile/… sizes and the 375px page
// margin so the mobile nav looks right even when this page is wide.
const phone = {
  position: 'relative',
  zIndex: 0,
  width: 375,
  maxWidth: '100%',
  overflow: 'hidden',
  border: '1px solid var(--border-line)',
  borderRadius: 24,
  '--page-margin': '26px',
  '--type-h4-size': '1.125rem',
  '--type-ui-size': '1rem',
  '--type-h2-size': '1.625rem',
  '--type-h2-lh': '1.24',
}

function ComponentPreview() {
  return (
    <>
      <main id="main" tabIndex={-1} className="container" style={preview}>
        <h1 className="t-h1">Components</h1>

        <section style={row}>
          <p className="t-label" style={caption}>
            Nav (desktop) — four states
          </p>
          {/* Pinned to the desktop layout; scrolls sideways on a phone. */}
          {['Case studies', 'Play', 'About', 'Resume'].map((page) => (
            <div
              key={page}
              style={{ border: '1px dashed var(--border-line)', position: 'relative', zIndex: 0, overflowX: 'auto' }}
            >
              <div style={{ minWidth: 720 }}>
                <Nav page={page} layout="desktop" />
              </div>
            </div>
          ))}
        </section>

        <section style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: 32 }}>
          <div style={row}>
            <p className="t-label" style={caption}>
              Nav (mobile) — interactive, tap Menu
            </p>
            <div style={phone}>
              <Nav page="Case studies" layout="mobile" />
            </div>
          </div>
          <div style={row}>
            <p className="t-label" style={caption}>
              Nav (mobile) — menu open, static preview
            </p>
            {/* inert: a picture of the open state, not a working menu. */}
            <div style={{ ...phone, height: 520 }} inert>
              <MobileMenuPanel current="About" />
            </div>
          </div>
        </section>

        <section style={row}>
          <p className="t-label" style={caption}>
            Section header
          </p>
          <SectionHeader>Selected work</SectionHeader>
        </section>

        <section style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: 64 }}>
          <div style={{ flex: '1 1 320px', maxWidth: 728 }}>
          <ProjectCard
            href="/components"
            title="Project title"
            description="One-line summary of the problem and what you did."
            meta="Discipline · Discipline · 2026"
          />
          </div>
          <div style={row}>
            <p className="t-label" style={caption}>
              Tag
            </p>
            <div>
              <Tag>UX Research</Tag>
            </div>
          </div>
        </section>
      </main>
      <div style={{ paddingTop: 24 }}>
        <p className="container t-label" style={{ ...caption, marginBottom: 16 }}>
          Play gallery — sample data (hidden on /play until playProjects.js has entries)
        </p>
        <PlayGallery projects={SAMPLE_PLAY_PROJECTS} />
      </div>
      <Footer />
    </>
  )
}

export default ComponentPreview
