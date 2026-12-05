import Footer from '../components/Footer'
import IntroBar from '../components/IntroBar'
import PlayGallery from '../components/PlayGallery'
import { PLAY_PROJECTS } from '../data/playProjects'

// Figma "Play — FINAL" (531:375). The gallery reads from
// src/data/playProjects.js and stays hidden until that list has entries.
const FACTS = [
  { text: 'Print, Riso + zines' },
  { text: 'Motion + campaigns' },
  { text: 'Data visualization' },
]

function Play() {
  return (
    <>
      <main id="main" tabIndex={-1}>
        <IntroBar facts={FACTS}>
          Just for fun — studio assignments, side projects and everything in between.
        </IntroBar>
        <PlayGallery projects={PLAY_PROJECTS} />
      </main>
      <Footer />
    </>
  )
}

export default Play
