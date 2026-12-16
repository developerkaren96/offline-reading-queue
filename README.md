# Offline Reading Queue

Save HTTP or HTTPS links, track reading progress and filter completed entries.

## Run locally

Requires Node.js 18 or newer and npm.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite.

## Checks

```sh
npm test
npm run build
```

## Implementation

- `app.ts` manages the browser interface and interactions.
- `core.ts` contains typed, independently tested logic.
- `style.css` provides responsive styles and visible keyboard focus.
- `tests.mjs` runs core tests with the Node.js test runner.

## Scope

Entries persist in browser localStorage when available. The app stores links and progress, and does not cache linked pages.

This is an independent portfolio prototype.
