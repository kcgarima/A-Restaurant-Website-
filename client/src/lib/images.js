import site from '../config/site'

// Adds a width to Unsplash photo links so we download the right size.
// Local files or other sites are returned unchanged.
export function img(url, width = 1200) {
  if (!url.includes('images.unsplash.com')) return url
  return `${url}?auto=format&fit=crop&q=75&w=${width}`
}

// Accepts a key from site.images (e.g. "momo") or a full URL.
export function photo(keyOrUrl, width = 1200) {
  return img(site.images[keyOrUrl] ?? keyOrUrl, width)
}
