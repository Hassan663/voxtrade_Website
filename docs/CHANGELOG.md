# Changelog

VoxTrade website: commit history grouped by date (newest first). Generated from `git log` on 2026-12-03.

## Milestones

- **2026-04-27:** initial Next.js site launched with animations, store badges and SEO metadata.
- **2026-05 → 2026-06:** removed fake stats; hosting migrated from Netlify to Vercel (static export dropped in favour of Vercel's native Next.js build).
- **2026-07 → 2026-08:** rebrand to the real VoxTrade candlestick logo and app icon; real App Store / Google Play links; hero phone demo redesigned to match the app.
- **2026-10:** launch release: live pricing from the VoxTrade API, working contact and newsletter forms (SMTP), QR download page, fake testimonials and unverified claims removed, sample data labelled.
- **2026-12:** Products navbar redesigned into a grouped mega-menu showing the full feature set; handover prep (docs, .gitignore, backend lockfile).

## History

### 2026-12-03
- 4483272 chore: add root .gitignore for OS junk, secrets and build output

### 2026-12-02
- 5f5e487 Redesign Products menu into grouped mega-menu with full feature set

### 2026-10-06
- 9dad997 Pre-launch QA: label sample data, remove unverified claims, align pricing, fix links, add QR code, mobile fixes

### 2026-10-05
- c359123 Website launch updates: live pricing API, working contact/newsletter forms, QR download page, remove fake testimonials and claims

### 2026-08-03
- 10c3418 New app-icon favicon, VoxAI candlestick branding, drop name from demo profile
- 7b31f2c Redesign hero phone demo to match real VoxTrade app (nav, screens, chart)
- d5ab27f Point store badges to real App Store and Google Play links
- 629c2d6 Update contact info, remove biometric/blog/reddit, brand AIChatBot icon, MT governing law

### 2026-07-30
- 71de571 Swap Hero/Footer to new candlestick logo; update footer links, email, location
- 50712f0 Update logo to real VoxTrade candlestick mark

### 2026-06-09
- 827f8ca Remove output export for native Vercel build
- feaa8af Remove vercel.json, let Vercel auto-detect static export
- 5726f5a Fix vercel.json output config for static export

### 2026-06-03
- d902bd8 Update netlify.toml for static export (publish out)

### 2026-05-19
- d125c62 Remove fake stats from website
- 0a3e1e3 Add Coming Soon popup and update social links
- 925bcb9 Add VoxTrade candlestick favicon

### 2026-04-28
- 9199f6f Add Vercel config

### 2026-04-27
- 411625d Add metadataBase for Open Graph and SEO
- 65a84fa Add Netlify config for Next.js deployment
- 38fea5b Revert to default arrow cursor
- d391eb3 Replace cursor arrow with cyan dot
- 4b94b67 Add custom dot cursor
- 33eb6ca Fix cursor pointer on all clickable elements
- cf0b0aa Add official App Store and Google Play badges
- 6135cec Initial commit - VoxTrade premium website with animations
