# Changelog

Every change to the app is listed here, newest first. Each entry says what changed for the user (features, UI) and for the code (functions, data).

## 0.3.0 — 2026-12-16

Full-screen app on the phone home screen.

### Added
- Web app manifest (`display: standalone`), iPhone tags and a red planner-book icon with "2027" in 4 sizes.
- Header, side padding and toasts keep clear of the notch and home bar.
- Test `tests/pwa.test.mjs` checks the manifest, icons and phone layout.

## 0.2.0 — 2026-12-16

Change tracking setup.

### Added
- Branch dashboard `branches.html`: every branch and pull request as one timeline.
- Automatic tests on every pull request (`npm test`): app smoke test + dashboard test.
- Pull request template with six headings (What changed, Features, UI, Functions, Data, Tests).

## 0.1.0 — 2026-12-16

First version of the 2027 planner.

### Added
- 7 tabs: Overview, My Goals, Planner, Today, Habits, Progress, Reflect.
- Wheel of Life as a radar chart, Top 3 priorities, 4 × 12-week cycles, low-energy daily routine.
- Goal widgets: job funnel, savings bars, weight dial, swim lane, sleep gauge, milestone paths, invest lock.
