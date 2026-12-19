# QuotaShelf

Workplace Efficiency · AWS Amplify Your Ideas · local phase 2

A solo developer can lose track of a trial while juggling multiple provider consoles. QuotaShelf puts the next decision for each service on one screen. It uses manually entered dates and allowances. It cannot measure usage, cancel subscriptions or send background notifications.

## Try it

Use Node 24 and npm in the repository root.

    npm ci
    npm run dev

Open the localhost URL printed by Vite. No account or environment file is needed. Start in the fictional judge demo. Add a trial ending tomorrow, inspect the board and calendar, and download JSON. Open the personal shelf to see a separate empty list. Reset demo regenerates examples relative to today.

## Features

- Red includes overdue items and dates through day 7. Yellow covers days 8–30. Green begins at 31. Text and counts accompany colors.
- Use One-time for hard expirations. Monthly and yearly specify the first reset. Today remains visible until local midnight, then recurring dates advance from the original anchor. A January 31 cycle returns to March 31 after February. Each view shows one nearest occurrence per record. Enter a separate hard expiry if needed.
- Search service names and allowances, combine category and urgency filters, and order cards by earliest date, latest date or name. Calendar follows filters in chronological order.
- Edit the original record from the board, cancel edits or confirm removal. Saving clears filters. Open “New here?” for a guided example. Keyboard users can tab through labeled controls and see the focus outline.
- Export saves the entire active shelf, including hidden records. Import validates the whole array before asking to replace that shelf. An empty array clears it on confirmation. Back up first.
- JSON records require unique string id (up to 128 characters), name (60), allowance (80), expiry (YYYY-MM-DD, years 1900–9998) and cycle (none, monthly or yearly). Category accepts Other, Compute, Storage, Design or API. Older records default to Other. Extra fields are discarded.
- Browser storage is local to the origin and profile. Clearing it deletes records. Use one tab at a time. Anyone sharing the profile can read both shelves. Keep secrets and account identifiers out.

## Screenshot placeholders

Pending local capture with fictional data only. Add docs/screenshots/board.png showing a filtered demo and docs/screenshots/mobile.png showing the monthly agenda at 375 px. Replace these notes with embedded images and descriptive alt text after review.

## Architecture and checks

React 19 + TypeScript + Vite. App loads separate localStorage keys qs.v1.demo and qs.v1.personal. The seed factory generates sample dates. Pure calendar arithmetic in src/lib uses UTC day coordinates for local calendar labels. Components render projections and export a browser Blob. No external API is called by the app.

    npm run lint
    npm test
    npm run build
    npm run preview

CI runs checks on Node 24. The frontend TypeScript project excludes amplify/ intentionally. Those Gen 2 sketches have no installed backend dependencies or deployed resources.

## Future Amplify Hosting release

Only after approval and account setup, review account eligibility, budget and the current [Amplify pricing](https://aws.amazon.com/amplify/pricing/). Local AWS spend is $0. Hosted target is $0 conditional on applicable allowances for builds, storage and transfer. Track usage and set billing alerts. Alerts do not cap charges.

1. Publish the reviewed main branch to a public GitHub repository with approval.
2. In Amplify Hosting connect that repository and branch. Configure frontend-only hosting with Node 24. Override any inferred backend build. Use npm ci in preBuild and npm run build in build. Set artifact baseDirectory to dist and files to **/*.
3. Review settings before starting the approved release. Verify HTTPS in a fresh profile, test demo isolation and export, and record the live URL.
4. Optional sync is separate work. Install compatible Gen 2 backend and CLI dependencies, add a backend TypeScript project, review quotas and test owner isolation with two users in an approved sandbox. Configure the frontend client from generated outputs and migrate personal records only with consent. Keep demo offline.

## Submission checklist

See the [eight submission checks](docs/ship-checklist.md) for evidence and outstanding approvals.

MIT licensed.
