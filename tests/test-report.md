# Ruta · browser regression report

Date: 2026-12-05T18:22:50.549Z

29 / 29 scenarios passed.

- PASS — Initial view, real zero progress and all local assets
- PASS — Legacy progress migrates; next button points to lesson 2
- PASS — Original URL runs the updated app without losing same-origin progress
- PASS — One continuous path: theory → words → practice → result → next lesson
- PASS — Last answer automatically completes the lesson; reload keeps the result
- PASS — Answered question and feedback survive reload; double answer cannot earn XP twice
- PASS — Marking a word never resets exercises; repeated known toggles do not farm XP
- PASS — An unsuccessful attempt does not unlock the next lesson; retry works
- PASS — Repeating a passed lesson cannot duplicate completion or answer rewards
- PASS — Every one of 38 lessons can be completed in sequence, including boundaries and the final lesson
- PASS — Dictionary search, diacritic-insensitive lookup, filters and empty state
- PASS — Flashcards flip, save, resume, rate and finish without an endless loop
- PASS — Random quiz uses only completed lessons and grants the daily bonus once
- PASS — Conjugation uses the selected verb and time; answers persist and spelling is correct
- PASS — Lesson notes persist and render as text, not injected HTML
- PASS — Placement recommends and actually opens a start topic without falsely completing earlier lessons
- PASS — Settings persist and destructive reset requires an explicit typed confirmation
- PASS — Export and restore a backup; invalid import leaves progress unchanged
- PASS — Corrupt stored JSON is backed up and never crashes the app
- PASS — Unavailable storage gives an honest warning, but lessons remain usable
- PASS — Progress synchronizes between tabs on the same device
- PASS — Mobile navigation works and all main screens fit 390px without horizontal overflow
- PASS — Responsive regression: 56 screens at widths from 320 to 1920 pixels
- PASS — Mobile same-page navigation closes the menu; Escape refreshes changed settings
- PASS — Browser back and the old hash URL retain the active lesson and answers
- PASS — The old single-file entry works directly from disk with no missing assets
- PASS — Returning to an older result continues to the next unfinished lesson, never loops through passed results
- PASS — Data integrity: 38 unique IDs, 118 checks, distinct answer options and correct indexes
- PASS — No JavaScript or missing-asset errors during the browser suite

Browser: Chromium, Playwright. Desktop: 1440×1000. Mobile: 390×844. All 38 lessons completed through UI controls in order.
