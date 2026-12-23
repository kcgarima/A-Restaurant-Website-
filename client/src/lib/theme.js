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
// Dark is the default; a visitor's saved choice wins.
export function applyTheme() {
  const css = `:root,.dark{${toCssVars(site.colors.dark)}}:root:not(.dark){${toCssVars(site.colors.light)}}`
  const style = document.createElement('style')
  style.id = 'site-theme'
  style.textContent = css
  document.head.appendChild(style)

  setDark(localStorage.getItem(STORAGE_KEY) !== 'light')
}

export function setDark(isDark) {
  document.documentElement.classList.toggle('dark', isDark)
  document.documentElement.style.colorScheme = isDark ? 'dark' : 'light'
  localStorage.setItem(STORAGE_KEY, isDark ? 'dark' : 'light')
}

export function isDark() {
  return document.documentElement.classList.contains('dark')
}
