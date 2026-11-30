import Footer from '../components/Footer'
import RhinestoneGif from '../components/RhinestoneGif'
// Instax scan (with its white border), served from /public. The previous
// portrait is kept at src/assets/images/niki-taradash1.jpg to switch back.
const PHOTO = '/assets/niki_kijitora.jpg'
import { SHOW_CONNECTING_THE_DOTS } from '../config/hidden'
import AboutJourney from './AboutJourney'
import styles from './About.module.css'

// Bio, as supplied by Niki (replaces the Figma frame's short bio).
const BIO = [
  'I am a senior graphic design and advertising dual-degree student at Boston University.',
  "Looking back on my childhood, I'd spend a month in Japan every summer attending the local elementary and middle school. Not only did that experience provide the ground work to my identity, but also an understanding of the simplicity and intentionality of Japanese design.",
  'As a product designer, I bring that practice into my work. When designing for users and thinking through their needs for functionality and usability, there is no room for clutter. Looking ahead, I want every product I build to feel like it was made with the same care.',
]

function About() {
  return (
    <>
      <main id="main" tabIndex={-1}>
        <section className={`container ${styles.hero}`}>
          <div className={styles.heroText}>
            <h1 className={styles.niki}>
              <RhinestoneGif
                gif="/assets/niki-script-once.gif"
                final="/assets/niki-script-final.png"
                alt="Niki"
                width="720"
                height="290"
                className={styles.nikiImg}
              />
            </h1>
            <p className={`${styles.statement} t-h1`}>
              I’m a product designer who believes the small details are where delight lives.
            </p>
            <div className={`${styles.bio} t-body`}>
              {BIO.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <img
            src={PHOTO}
            alt="Niki sipping an iced matcha, Instax photo."
            className={styles.portrait}
            width="629"
            height="980"
          />
        </section>

        {/* Only while switched on (src/config/hidden.js); the production build
            drops the section's code entirely. */}
        {SHOW_CONNECTING_THE_DOTS && <AboutJourney />}
      </main>
      <Footer />
    </>
  )
}

export default About
