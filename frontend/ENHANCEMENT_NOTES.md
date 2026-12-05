# ObtiCore enhancement notes

## Assets
- Client-provided: `public/brand/obticore-logo.png` (official logo, whitespace margin trimmed only), `public/favicon.png` + `public/apple-touch-icon.png` (globe mark from the logo), and photos in `public/images/client/` (security-operations, consulting-meeting, data-center, healthcare-imaging; full + 720px versions).
- Externally sourced stock photos: NONE (see README of delivery summary).
- Not used: the portrait photo (no verified name/title supplied; Leadership page requires approved profiles).

## Files modified
- `src/features/obticore-site.tsx` – logo in header/footer, Photo/FlowArt/ServiceMedia helpers, hero photo layer, service card media, About/Difference photos, PageHero `image` prop.
- `src/styles.css` – appended logo, photo, hero-drift, entrance, hover and reduced-motion rules.
- `src/routes/__root.tsx` – favicon / apple-touch-icon links.

## Run
npm install --legacy-peer-deps && npm run dev   (build: npm run build)
