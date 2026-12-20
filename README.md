# QuotaShelf

Workplace Efficiency · AWS Amplify Your Ideas

[Live demo](https://quotashelf.amplify.app) · [Repository](https://github.com/lhgsjm/quotashelf-amplify)

A solo developer can lose track of a trial while juggling multiple provider consoles. QuotaShelf puts the next decision for each service on one screen. It uses manually entered dates and allowances. It cannot measure usage, cancel subscriptions or send background notifications.

## Screenshots

![QuotaShelf deadline board](docs/screenshots/board.png)

*The board color-codes deadlines by urgency so you can see what needs attention first.*

![QuotaShelf on a narrow screen](docs/screenshots/mobile.png)

*The mobile layout keeps the shelf accessible on a phone.*

## Local development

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

## Architecture and checks

React 19 + TypeScript + Vite. App loads separate localStorage keys qs.v1.demo and qs.v1.personal. The seed factory generates sample dates. Pure calendar arithmetic in src/lib uses UTC day coordinates for local calendar labels. Components render projections and export a browser Blob. No external API is called by the app.

    npm run lint
    npm test
    npm run build
    npm run preview

CI runs checks on Node 24. The frontend TypeScript project excludes amplify/ intentionally. Those Gen 2 sketches have no installed backend dependencies or deployed resources.

## Hosting and cost

Amplify Hosting serves the static `dist/` output from `npm run build`. The hosting budget is **$0** on the free plan while builds, storage and transfer stay within applicable allowances. Check [Amplify pricing](https://aws.amazon.com/amplify/pricing/) and monitor usage. The app needs no database or backend services.

## Submission checklist

See the [eight submission checks](docs/ship-checklist.md) for evidence and outstanding approvals.

MIT licensed.
