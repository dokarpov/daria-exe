# DARIA.EXE — The product office

A browser investigation game about decisions under uncertainty.

[Enter the office](https://dokarpov.github.io/daria-exe/)

Explore illustrated rooms, inspect records, reproduce a setup failure, configure a rollout and write an evidence-backed handover. Continue into the morning shift: route the resulting support cases, allocate three team members, run work cycles and check who actually got a resolution.

The two connected chapters use explicit authored simulation data. The separate Bing experiment archive links a documented real case and includes a revenue modelling exercise. The app saves on your device and exports a JSON shift report.

## Development

`npm install`, then `npm run preview`.

- Logic: `node --test tests/logic/world.test.mjs`
- Two-chapter browser flow: `npx playwright test --config playwright.world.config.ts`
- Full browser suite: `npm run test:ui`

The previous card release remains at `/legacy/`. The world uses self-hosted Syne and IBM Plex Sans. See [release notes](docs/evidence-world.md) for simulation rules and validation boundaries.
