# QuotaShelf submission readiness

These eight checks organize the project materials in this repository. External submission requirements have not been independently verified.

| # | Deliverable | Status | Evidence or next evidence location |
|---|---|---|---|
| 1 | Workplace Efficiency use case and working demo | Ready locally | README.md, src/seed/index.ts and src/App.tsx |
| 2 | Reproducible frontend and checks | Passed locally | package.json, src/lib/*.test.ts and results below |
| 3 | Public source and license | Published (2026-12-20) | https://github.com/lhgsjm/quotashelf-amplify (CI passing, 44 unit tests), LICENSE and README.md |
| 4 | Live Amplify app and cost review | Live on Amplify Gen 3 (2026-12-20) | Production: https://quotashelf.amplify.app (deployment a7lsah1042, HTTP 200, ap-southeast-2); Preview: https://preview-kgbe--quotashelf.amplify.app (deployment eaxmowkyvw). AWS Free plan, zero paid resources, $0 hosting cost so far, $100 starting credits intact |
| 5 | Amplify skill evidence | Recorded (2026-12-20) | [docs/deployment-log.md](deployment-log.md) — Agent Toolkit for AWS `aws-amplify` skill (Gen 3 route: `aws amplifygen3 create`/`deploy`) |
| 6 | Product screenshots | Done (2026-12-20) | [docs/screenshots/board.png](screenshots/board.png) (1280x800) and [docs/screenshots/mobile.png](screenshots/mobile.png) (390x844), captured from live production |
| 7 | Demo video under three minutes | Recording pack ready, recording/publication pending | [docs/video-pack/](video-pack/) narration (342 words, 2:53 target), shot list, recording checklist. Add final duration and video URL here |
| 8 | Article and submission | Draft ready, publication and submission need approval | [Article](article-draft.md). Add verified links, published URL and submission receipt here |

## Phase 2 local verification

Node 24.24.0. Both TZ=Pacific/Kiritimati npm test and TZ=America/Los_Angeles npm test passed 26 tests in two files. npm run lint passed TypeScript and ESLint. npm run build produced dist/index.html and hashed assets.

Static review covered viewport metadata, grid sizing, wrapping, visible focus and the agenda at 600 px and below in index.html and src/style.css. Browser verification remains open. At 320, 375 and 768 px, check a 60-character service name, file picker and date input for horizontal overflow. Tab through filters, edit and cancel, decline deletion, then check invalid import and restore a demo backup. Verify the personal shelf remains unchanged.
