# Restored Early Signal: defect audit

29 November 2026. Baseline: original Sites version 1, source 002024c, preserved in restoration commit 91ea687. Changes here are narrow usability/runtime repairs to that prototype, not a new game direction. The archived Sites instance remains unchanged.

| Finding | Evidence | Repair |
|---|---|---|
| Completed runs were labelled Resume mission | Walked the live office → data → pilot → title route; button resumed an ending | Completed saves offer Review completed mission and Start a new run; unfinished runs retain Resume mission |
| Exit was discoverable only through the logo and could scroll out of view | Original game header/logo markup and non-sticky header | Explicit Save & exit text and sticky original header |
| Save failures were silently swallowed | Empty catch around localStorage.setItem | Visible status explains that progress is only retained in the open tab when saving fails |
| Sound off left a prior action effect playing | Effect audio and ambient track have separate ownership; only ambient had cleanup | Stop effect on mute/exit/unmount; pause ambient audio when the page is hidden |
| New stage heading could remain outside the visible viewport | Focus used preventScroll:true | Normal focus reveals the active stage heading |
| Critical mobile copy was undersized | 9px metric notes, 10px stat labels, 14px task paragraphs | Larger mobile text and spacing within the original composition; sticky exit retained on small phones |
| Rebuilding restored source was not configured | Root package lacked React/esbuild and a build command | Pin runtime/build dependencies and build the original JSX lineage into the deployed bundle |
| Browser caches could keep stale UI assets | Original index used unversioned bundle/styles | Versioned CSS and JS URLs for this repair |

## Verification

Four mission logic checks include every one of the 12 possible paths and exact save restoration. Browser regressions cover original routes/endings, save/reload/replay, explicit exit, completed-run review/new run, denied storage, muting effects and viewport overflow. Configured for desktop Chromium, iPhone WebKit and a 320×568 phone. Final CI outcome is reported at release time, not inferred from this checklist. Live desktop inspection was performed on the original version before repairs; no claim of manual mobile inspection is made.

## Product gaps deliberately not disguised as defects fixed

This is still the original short authored scenario. Its action buttons narrate work; they do not play recordings or manipulate raw evidence. Clarity/Influence/Patience and outcome scores are authored mechanics, and the support uplift is a scripted consequence, not measured customer data. There are only two investigation branches and three endings. This batch does not validate fun, learning, retention or conversion and does not change the original scenario to manufacture those results. New content or mechanics must be reviewed separately against the preserved baseline.
