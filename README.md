# THE FIVE HEART HOTEL

Frontend-only restaurant website (modern Nepali/Himalayan cuisine) with the "Midnight Ember" dark-first design.
React + Vite + Tailwind + Framer Motion + React Router + zod. No backend, admin panel or database yet.

## Run

```bash
cd client
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in client/dist
npm run lint
```

## Pages

Home, Menu (categories, search, filters), Reserve, About, Gallery (lightbox), Contact, 404.
Reservations and contact messages open WhatsApp or your email app with the details prefilled.

## Edit your content

- `client/src/data/menu.js` - categories and dishes (name, price, veg, spice, photo).
- `client/src/config/site.js` - name, phone, WhatsApp number, email, address, hours, photos, copy, colours.
- Before deploying, change the placeholders: contact details, `site.url`, and the domain in `client/public/sitemap.xml` and `robots.txt`.

## Folder structure

```
client/   React app
server/   reserved for a future API (uploads/ is git-ignored)
.env.example
```
