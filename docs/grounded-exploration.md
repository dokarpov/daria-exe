# Grounded exploration correction

## Original direction recovered

User instructions recovered from November 4–5 and 13: a screen-filling world, canonical Daria movement, minimal UI, proximity interactions, visual rooms, practical investigations and sparse consequential decisions. Keep the original v3.8 game separately. Do not invent a replacement concept or treat implementation tests as design approval.

Inspected source: `prototype/narrative-v5-office:v5/office/index.html`, commit 1936ad2 (explorable office prototype). This supplies the actual lobby, Research, Analytics, Launch, Rooftop, Daria walk sheet, coordinate movement, proximity inspection, doors and modal documents. The correction restores that structure. It does not claim to restore all 54 previously discussed screens or a GTA-scale world.

## What changed

The screen is the room, with a visible moving player. WASD/arrows, touch direction controls, floor taps and tap-to-approach objects all act on the same position state. Doors transport the player between the original rooms. Documents appear inside the world; there is no scrolling dashboard below the room.

The unsupported onboarding/staffing story is absent from this build. No fabricated timer, time costs, staff capacity, hidden cause, customer quotes, future commercial outcomes or learning scores are used. The previous replacement survives only as archived code, not as the conceptual foundation.

## Source-based task

Source: https://www.kaggle.com/datasets/yufengsui/mobile-games-ab-testing
Downloaded via the publisher API on November 28, 2026. The uploader attributes it to the earlier DataCamp project 184; that project URL now redirects to a different project. Independent company-origin verification is unavailable. Do not describe this as verified internal production data.

Inspected CSV SHA-256: `9f53027065840672e77303281289988371d4a6b67c7dcd3bd4e6306a2a263dc8`.

All 90,189 rows were parsed locally. Gate 30: 44,700 players, 20,034 day-one returns, 8,502 day-seven returns. Gate 40: 45,489 players, 20,119 day-one returns, 8,279 day-seven returns. The app recomputes percentages and differences from those counts. The approximate interval is an unpooled normal approximation for independent proportions, explicitly labelled.

Kaggle metadata reports an unknown license; raw player rows are not redistributed. Only derived aggregate counts, provenance and source links are included. `scripts/verify-cookie-cats.mjs` reproduces the source hash and aggregate checks from a separately downloaded original CSV. The app also permits local source-file verification without uploading or persisting player records.

The player changes the retention horizon, attaches source-backed comparisons and limitations, then writes a recommendation. The rooftop shows that recommendation and its actual evidence trail. It does not invent what the company did or what happened after a hypothetical release.

## Mechanic provenance

| Interaction | Actual basis | Application |
|---|---|---|
| Walking, proximity, doors | Existing v5 source, inspected directly | Restored coordinate loop and original walk sprite |
| Full-screen room with sparse UI | Existing v5 source and recovered user instructions | No card grid or dashboard below the world |
| Group comparison | Inspected CSV and field definitions | Retention counts with full-group denominators |
| Uncertainty calculation | Standard independent-proportion normal approximation | Method stated; no population/financial certainty claim |
| Recommendation and handover | User request for practical tasks | Player-authored conclusion with attached records, no correctness score |

The Operator/Papers, Please were checked as contextual references only. No claim is made that their gameplay was reproduced or thoroughly validated through play. The precise Edwin reference URL could not be recovered; no guessed site is used as evidence of fidelity.

## Validation boundary

Automated checks verify arithmetic, source parsing, saves, actual player movement, room traversal, comparison controls, recommendation, export and mobile layout. They do not establish fidelity beyond the specific recovered elements, user approval, enjoyment, learning or commercial validity.

## Visual asset defect found in review

The v5 embedded cutout erases much of Daria's dark clothing (its alpha channel is zero there). The intact `char_walk.png` from the existing v3.2 archive preserves the complete figure, with its original matte. This build renders the untouched archive strip through CSS sprite coordinates rather than redrawing the character or pretending the cutout is repaired. A clean full-body transparency pass is still needed; this is not final sprite compositing.

## Camera and signed-record integrity

The room plate, player and object markers now share a single camera layer at the original room-image aspect ratio. The viewport follows Daria within the room bounds. Offscreen destination controls start a walk toward the real object; they do not teleport or add business rules. Floor taps are converted through the room's transformed bounding rectangle. This addresses the earlier mobile cover-crop where markers stayed viewport-relative while the room art was cropped separately.

Pinned source records now capture their actual values, source URL/hash and capture time. Signing deep-copies the attached records and memo into a numbered revision. Editing the draft, pinning more evidence or inspecting another metric does not rewrite an earlier signed handover. The case file shows captured numerators/denominators; the rooftop lets the player inspect prior revisions. Exports separate signed copies from the current draft. These are local saved records, not cryptographic signatures or externally verified attestations.

Older saved handovers are retained with an explicit note if historical evidence values were never captured. No retrospective snapshot is fabricated. Tests cover source/draft mutation after signing, revision history, export isolation, migration, malformed nested records, camera bounds and the full browser path through two signed revisions.

## Entry-flow repair and asset recovery · 29 November

Player screenshots exposed untested usability failures: no introduction, unclear navigation, a scrolling-away close control and no explicit continuation. Task panels now use a fixed header and separately scrolling document. First entry explains the goal, saves, navigation and that no upload is needed. It leads to the brief. Each investigation document supplies a next destination. Pause offers resume or return to title. Mobile arrow-pad controls are hidden in favour of tap-to-walk and named destinations. These checks do not establish that the gameplay is enjoyable.

The original DARIA_EXE_Unity_ResearchLab.zip was recovered and inspected. Its six raster assets decode correctly, unlike two damaged files in the Unity branch. The untouched 480×360 player_sheet.png is included as daria-recovered.png and rendered using CSS sheet coordinates, replacing the earlier matte-backed strip. The archive lab image and remaining layers are recovered but are not all integrated; no full art restoration is claimed.
