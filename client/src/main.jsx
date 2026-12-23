import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import './index.css'
import App from './App.jsx'
import { applyTheme } from './lib/theme'

// Apply colors from site.js before the first paint.
applyTheme()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* reducedMotion="user" turns animations down for people who request it */}
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </MotionConfig>
  </StrictMode>,
)
