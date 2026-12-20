# QuotaShelf FAQ for judges

### What should I try first?

Add a fictional trial ending tomorrow on the demo shelf. Find it on the board and in Calendar, then switch to Personal to see how the two shelves stay separate.

### Why use localStorage?

One person can track a small list across visits without signing in. The tradeoff is that the list stays in one browser profile on one origin. Clearing site data deletes it.

### Who can read my records?

The app sends no shelf entries to a server. Anyone using the same browser profile can open both shelves. Keep credentials out of entries and treat exported JSON as readable by anyone with the file.

### Can I track two deadlines for one provider?

Yes. Add a monthly reset and a one-time trial expiry under the same name. Each has its own ID, so editing one leaves the other intact.

### How do I move to another browser?

Export the active shelf as JSON. In the destination browser, back up any existing entries first. Import validates the file and asks before replacing the entire selected shelf, including filtered entries.

### What does it cost to run?

The hosting target is $0 within applicable free allowances. Build time, storage and traffic can affect the bill. Check [Amplify pricing](https://aws.amazon.com/amplify/pricing/) against expected usage. The demo needs no hosted database or authentication service.

### Why Amplify Hosting, and where does Gen 3 fit?

Amplify Hosting can serve the static files Vite produces in dist/ without a running application server. The repository documents a Gen 2 TypeScript backend sketch. The current frontend has no dependency on a Gen 3 backend.

### How would personal sync work?

Keep the demo signed out. The [auth sketch](../amplify/auth/resource.ts) proposes email sign-in and the [data sketch](../amplify/data/resource.ts) restricts deadlines to their owner. Before deployment, add category to the schema, type-check the backend, test isolation between accounts and budget for usage. Then offer an explicit upload of personal records and handle conflicting edits across devices.
