import { lazy, Suspense, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Nav from './components/Nav'
import ScrollToTop from './components/ScrollToTop'
import RouteFocus from './components/RouteFocus'
import SmoothScroll from './components/SmoothScroll'
import Landing from './sections/Landing'
import About from './sections/About'
import Play from './sections/Play'
import Resume from './sections/Resume'
import HomewardCaseStudy from './pages/HomewardCaseStudy'
import BostonHacksCaseStudy from './pages/BostonHacksCaseStudy'
import ImmigrationEnforcementReporterCaseStudy from './pages/ImmigrationEnforcementReporterCaseStudy'
import CenseCaseStudy from './pages/CenseCaseStudy'
import { CENSE_PATH, HIDDEN_PATHS, PLAY_PATH, SHOW_CENSE_CASE_STUDY, SHOW_PLAY } from './config/hidden'
import { CASE_STUDIES_ID } from './hooks/useWorkLinkHandler'


// Dev-only gallery of the shared components, for checking against Figma.
const ComponentPreview = import.meta.env.DEV ? lazy(() => import('./pages/ComponentPreview')) : null

function App() {
  const [homeKey, setHomeKey] = useState(0)

  return (
    <>
      <SmoothScroll />
      <ScrollToTop />
      <RouteFocus />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Nav onHomeClick={() => setHomeKey((key) => key + 1)} />
      <Routes>
        <Route path="/" element={<Landing key={homeKey} />} />
        <Route path="/about" element={<About />} />
        {/* Play: only while switched on (src/config/hidden.js). When the flag is
            off, the build drops the page's code entirely. */}
        {SHOW_PLAY && <Route path={PLAY_PATH} element={<Play />} />}
        <Route path="/resume" element={<Resume />} />
        <Route path="/work/homeward" element={<HomewardCaseStudy />} />
        <Route path="/work/bostonhacks" element={<BostonHacksCaseStudy />} />
        <Route path="/work/immigrationenforcementreporter" element={<ImmigrationEnforcementReporterCaseStudy />} />
        {/* Cense: localhost only for now (src/config/hidden.js). */}
        {SHOW_CENSE_CASE_STUDY && <Route path={CENSE_PATH} element={<CenseCaseStudy />} />}
        {/* Old "Work" path: the home page, scrolled to the case studies. */}
        <Route path="/work" element={<Navigate to="/" replace state={{ scrollTargetId: CASE_STUDIES_ID }} />} />
        {/* Hidden pages (src/config/hidden.js) go to the home page. */}
        {HIDDEN_PATHS.map((path) => (
          <Route key={path} path={`${path}/*`} element={<Navigate to="/" replace />} />
        ))}
        {ComponentPreview && (
          <Route
            path="/components"
            element={
              <Suspense fallback={null}>
                <ComponentPreview />
              </Suspense>
            }
          />
        )}
      </Routes>
    </>
  )
}

export default App
