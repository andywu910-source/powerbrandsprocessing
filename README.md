# Powerbrands NY

B2B site for [powerbrandsprocessing.com](https://powerbrandsprocessing.com) — Cannacure NY INC dba Powerbrands NY. White-label and co-packing for pre-rolls, vapes, and flower in Flushing, Queens.

## Develop

```bash
npm install
npm run dev
```

## Before launch

Edit `src/config/site.ts`.

- `license.showNumber` — public NY OCM license line. On.
- `location.showStreetAddress` — street address. Off until confirmed. While off, the site shows “Flushing, Queens, NY”. The street string is in `src/config/address.server.ts` and is not included in the browser bundle.
- `email` — inquiry address for the quote brief and footer.

The quote form prepares a brief in the browser. It does not file the brief on a server until that step is wired up.

## Build

```bash
npm run build
```

`output: 'export'` writes a static site to `out/`. Pushing `main` runs `.github/workflows/deploy.yml`, which publishes `out/` to GitHub Pages for `powerbrandsprocessing.com`. Serve `out/` with any static file server. `next start` is not used.
