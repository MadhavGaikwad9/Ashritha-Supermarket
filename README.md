# Ashritha Supermarket

An informational, static corporate website for Ashritha Supermarket, part of Ashritha Group.
The project does not include e-commerce, accounts, checkout, pricing, forms, shopping lists,
tracking or browser persistence.

## Requirements

- Node.js 20 or newer
- npm

## Installation

```powershell
npm install
```

## Development

```powershell
npm run dev
```

Open `http://localhost:3000`.

## Unit tests

```powershell
npm run test:run
```

## Browser tests

Build the static export before running browser tests:

```powershell
npm run build
npx playwright install chromium
npm run test:e2e
```

## Static build and preview

```powershell
npm run build
npm run preview
```

The deployable static site is generated in `out/`.

Set `NEXT_PUBLIC_SITE_URL` to the approved production origin before the final build so sitemap
and robots metadata use the correct domain. Verified client content should replace all clearly
labelled sample and draft values before publication.
