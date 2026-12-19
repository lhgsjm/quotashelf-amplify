# QuotaShelf submission readiness

These eight checks organize the project materials in this repository. External submission requirements have not been independently verified.

| # | Deliverable | Status | Evidence or next evidence location |
|---|---|---|---|
| 1 | Workplace Efficiency use case and working demo | Ready locally | README.md, src/seed/index.ts and src/App.tsx |
| 2 | Refresh checks | Passed locally | package.json, src/lib/*.test.ts and results below |
| 3 | Public source and license | Local only, publication needs approval | LICENSE and README.md. Add repository URL here after publication |
| 4 | Live Amplify app and cost review | Pending account, budget and deployment approval | README.md hosting plan. Add verified HTTPS URL and usage review here |
| 5 | Amplify skill evidence | Pending actual use | Record skill name, date, prompt, resulting change and redacted transcript here after authorized use |
| 6 | Product screenshots | Placeholders only | README.md screenshot notes and planned docs/screenshots/board.png and mobile.png |
| 7 | Demo video under three minutes | Script ready, recording and publication pending | [Walkthrough](demo-script.md). Add final duration and video URL here |
| 8 | Article and submission | Draft ready, publication and submission need approval | [Article](article-draft.md). Add verified links, published URL and submission receipt here |

## Phase 2 local verification

Node 24.24.0. Both TZ=Pacific/Kiritimati npm test and TZ=America/Los_Angeles npm test passed 26 tests in two files. npm run lint passed TypeScript and ESLint. npm run build produced dist/index.html and hashed assets.

Static review covered viewport metadata, grid sizing, wrapping, visible focus and the agenda at 600 px and below in index.html and src/style.css. Browser verification remains open. At 320, 375 and 768 px, check a 60-character service name, file picker and date input for horizontal overflow. Tab through filters, edit and cancel, decline deletion, then check invalid import and restore a demo backup. Verify the personal shelf remains unchanged.
