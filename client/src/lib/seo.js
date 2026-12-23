import { useEffect } from 'react'
import site from '../config/site'

// Create or update one <meta> tag in <head>.
function setMeta(attr, key, content) {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attr, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

/**
 * Sets the page title, description and social-share tags.
 * Call it once at the top of every page component.
 */
export function usePageMeta(title, description = site.description) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${site.name}` : site.name
    document.title = fullTitle
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', site.url + window.location.pathname)
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', description)
  }, [title, description])
}
