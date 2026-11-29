# DARIA.EXE: version audit and exact Sites restoration

29 November 2026. Scope: 232 locally reachable commits, 119 distinct code blobs, all fetched remote branch tips, plus the separately hosted Sites repository. The CSV records every reachable code snapshot by path/blob SHA; the ref list records branch tips. Static code comparison covers the product families below. Historical browser tests were not rerun for every commit; old CI labels do not establish approval or usability. This inventory includes duplicated local/remote commits, documentation-only commits and publication commits; it is not a count of distinct playable games.

## Restoration source

Sites project `appgprj_6af72c361a808191a78f94e2e00b8bbd`, title DARIA.EXE — Early Signal, version 1, source `002024c739f8e989e9857ff2b221174d82b4ac3e`, created/published 13 November. Its deployed files are copied byte-for-byte to the GitHub root. `restored-site/source-manifest.json` records all 16 SHA-256 values; source and original tests are retained under `restored-site/`. No new mechanics, wording, typography or art were added to the restored build. Sites was already live at that exact version and was not overwritten.

The recovered conversation confirms the requested Early Signal direction on 13 November: Dasha’s room to Mission Complete, illustrated layered rooms, sparse tasks and divergent routes/endings. Retrieval did not return an explicit acceptance of this exact saved revision. Therefore this is identified as the original preserved Sites prototype, not independently labelled as a proven approved release. It is the only DARIA.EXE Site in the complete current owner inventory (8 Sites, no next page).

## Code families and divergence

| Family | Source | What is actually in code | Audit finding |
|---|---|---|---|
| v3.5 | `release/v3.5.0` | Quick Play, investigation/evidence classification and case controls | Card/classification build; not the requested Sites mission |
| v3.6 | `release/v3.6.0` | Consumer opening, same investigation engine | Entry redesign did not create a world |
| v3.7 / mobile hotfix | `release/v3.7.0`, `hotfix/v37-mobile-result` | Branching case-board actions, mobile result repairs | Functional lineage distinct from Sites |
| browser v3.8 | `release/browser-v3.8` | Incident-first entry, decision/debrief/replay and offline shell | Browser card release, not a substitute for Sites |
| Unity/layered research branches | `unity/*`, `fix/layered-2d-office`, archive/research branches | Scene builder, movement, proximity, raster layers, guided research tasks | Separate experimental engine. Two inspected Git rasters fail decoding; six rasters in the original Unity ZIP decode correctly. Not evidence of a released complete world |
| cinematic landing | `feature/universe-2026-landing` | Prepared art and composition around a landing | Presentation track, not mission equivalence |
| Night 01 v4 | `prototype/narrative-v4-night01` | Illustrated narrative mission, authored decisions, morning endings | Precursor with different opening; not the saved Sites source |
| explorable office v5 | `prototype/narrative-v5-office`, `1936ad2` | Embedded room plates, walk sprites, proximity objects and authored conversations | Art/movement source. Substituting it for the Sites mission discarded the approved direction’s mission structure |
| Early Signal Sites | `002024c` in separate Sites repository | Briefing → Dasha’s office → Analytics OR Research → Release → rooftop; 3 action decisions per run; 3 endings; local save/resume/replay; room art, Dasha poses and audio | Actual restoration target. It is a short authored branching prototype, not free walking or raw-data manipulation |
| evidence world | `2f6fd88`, PR14 | Free room visits, fictional cohorts/support records, time costs, release thresholds | Replaced the mission/runtime rather than extending Sites. New numerical rules were unsupported by the user’s real-data constraint |
| connected shifts | `79ca44d`, PR15 / `c875db9` | Night-to-morning carryover, staffing and queue cycles; promoted to main | Further invented simulation rules. Passing tests became the release justification without demonstrating fidelity to Sites |
| Cookie Cats exploration | `9f40b79` through `2eb62d8` | New sourced dataset, movement markers, text panels, calculation, memo/signatures and exports | Real-data correction replaced the story and endings again. Players were asked to navigate documents rather than play the recovered mission |
| late patches | `a643890`, `17975ec`, `0650b22`, `7eb30bc`, `2eb62d8` | Camera, saved evidence, workbench, onboarding/exit fixes, restored transparent sprite | Some technical defects addressed, but no restoration of the original mission. Repeated patching entrenched the wrong base |

## Why the rejected build happened

1. Wrong baseline: the separate Sites source repository was not opened before the redesigns. GitHub v5 artwork was mistaken for the full restoration target.
2. Scenario replacement: Early Signal’s briefing, two routes and three endings were replaced first by fictional simulation rules and then by Cookie Cats document analysis. A sourced dataset corrected provenance, but did not preserve the game.
3. Decorative spatial navigation: labelled buttons and floor movement were added without demonstrating a reason to traverse the room. The same action appeared in multiple overlays.
4. Responsive failure: the document and its close control shared a scroll container. On a phone, the exit scrolled away. HUD, destination labels, prompts and controls competed for the same screen.
5. Asset provenance was fragmented: v5 cutouts, v3.2 matte-backed strip and Unity assets were interchanged. The original transparent sheet was recovered only after the user rejected the result.
6. Wrong release gate: automated checks proved scripted clicks, saved counts and arithmetic. They did not test whether a new player understood purpose, start, navigation, exit or continuation; nor whether the result matched the Sites prototype.
7. Approval conflation: proposal, experimental preview, passing CI and production promotion were not kept as separate states. PR15 promoted a new direction rather than an exact approved artifact.

## Limits of the original prototype, preserved deliberately

The recovered Sites code is not perfect: actions are authored button choices; statistics are fixed deltas; outcome scores and +38% support tickets are authored values; there is no raw recording playback, free character movement or live dataset. Those limitations are reported, not silently rewritten during rollback. The user requested recovery, so the restoration preserves them exactly. Future development must start from this artifact and use explicit, separately reviewable changes.

## Restoration verification

Three original mission logic tests pass locally. Release CI checks every deployed file against the original Site hashes, exercises desktop Chromium and iPhone WebKit through the original routes/endings/save/resume/replay, and only then publishes the restored root. Current CI status is reported separately; this document does not claim unrun historical QA or design approval.
