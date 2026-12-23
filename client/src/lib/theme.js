import site from '../config/site'

const STORAGE_KEY = 'theme'

// Turns { accentHover: '#fff' } into "--c-accent-hover: #fff;"
function toCssVars(palette) {
  return Object.entries(palette)
    .map(([key, value]) => {
      const name = key.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase())
      return `--c-${name}: ${value};`
    })
    .join('')
}

// Writes the colors from site.js into the page as CSS variables.
export function applyTheme() {
  const css = `:root{${toCssVars(site.colors.light)}}.dark{${toCssVars(site.colors.dark)}}`
  const style = document.createElement('style')
  style.id = 'site-theme'
  style.textContent = css
  document.head.appendChild(style)

  // Use the saved choice, otherwise the visitor's system preference.
  const saved = localStorage.getItem(STORAGE_KEY)
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  setDark(saved ? saved === 'dark' : prefersDark)
}

export function setDark(isDark) {
  document.documentElement.classList.toggle('dark', isDark)
  localStorage.setItem(STORAGE_KEY, isDark ? 'dark' : 'light')
}

export function isDark() {
  return document.documentElement.classList.contains('dark')
}
