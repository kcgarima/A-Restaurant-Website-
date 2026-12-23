import { Route, Routes, useLocation } from 'react-router-dom'
import SmoothScroll from './components/effects/SmoothScroll'
import CursorGlow from './components/effects/CursorGlow'
import PageTransition from './components/effects/PageTransition'
import Preview from './pages/Preview'
import WipeDemo from './pages/WipeDemo'

// Phase 1 preview. Real pages and routes arrive in Phase 2.
export default function App() {
  const location = useLocation()

  return (
    <>
      <SmoothScroll />
      <CursorGlow />
      <PageTransition>
        {/* Routes gets the location so the old page stays visible while it wipes out */}
        <Routes location={location}>
          <Route path="/" element={<Preview />} />
          <Route path="/wipe-demo" element={<WipeDemo />} />
        </Routes>
      </PageTransition>
    </>
  )
}
