import { Route, Routes, useLocation } from 'react-router-dom'
import SmoothScroll from './components/effects/SmoothScroll'
import CursorGlow from './components/effects/CursorGlow'
import PageTransition from './components/effects/PageTransition'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ErrorBoundary from './components/layout/ErrorBoundary'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Reserve from './pages/Reserve'
import About from './pages/About'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

export default function App() {
  const location = useLocation()

  return (
    <ErrorBoundary>
      <SmoothScroll />
      <CursorGlow />
      <Navbar />
      <PageTransition>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/reserve" element={<Reserve />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </PageTransition>
    </ErrorBoundary>
  )
}
