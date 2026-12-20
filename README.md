# DARIA.EXE — Early Signal

[Play Case 01 in your browser](https://dokarpov.github.io/daria-exe/)

Sign-ups have quadrupled. At midnight the new onboarding is due to go live for everyone. As the product lead, investigate the launch in Analytics or call Inez in Research. Choose how much evidence to collect, then run a 10% pilot, hold the launch overnight, or roll out to everyone. The morning debrief shows the consequence of your choice and the evidence you gathered.

Early Signal is one authored mission with two investigation branches and three endings. Its metrics and consequences belong to the scenario. Progress saves in the same browser on this device. Use **Save & exit** to pause a run. After an ending you can review it or play again.

## Run locally

```sh
npm ci
npm run build
npm run preview
```

Open http://127.0.0.1:4173/. The mission source is in `restored-site/src/`.

```sh
node --test restored-site/tests/mission.test.mjs
npx playwright install chromium webkit
npx playwright test --config playwright.restored.config.mjs
```

These browser tests use the local preview. To check a published release, open the public URL above.

## Other prototypes

The connected shifts, staffing simulation and JSON report belong to the [experimental world](docs/evidence-world.md). The [version audit](docs/restore-audit.md) records the earlier card releases, the Unity experiments and the original Sites mission. See the [restoration notes](docs/restored-prototype-audit.md) for the changes made to the public mission.
