# Building QuotaShelf for the afternoon before a trial ends

Imagine opening a design tool on Friday afternoon to export a prototype. The trial ended on Thursday. The reminder arrived in a mailbox you rarely check, and the date never made it onto your project calendar. The frustrating part is how little time the decision would have taken on Wednesday.

Independent developers make dozens of small commitments while building a product. A hosting allowance renews each month. A design trial runs for two weeks. A batch of promotional credits expires at the end of a quarter. Each provider can explain its own terms, but the developer has to assemble a schedule across all those services. That coordination takes time away from the work the services were supposed to support.

## A small weekly ritual

I built QuotaShelf around a question I can ask at the start of a work session. Which deadlines deserve attention this week?

Opening [quotashelf.amplify.app](https://quotashelf.amplify.app) brings up a fictional workspace right away. A reviewer can add a service, describe the allowance in familiar units and choose a date. A one-time entry represents a hard deadline. A recurring entry represents a reset. If a service has both a monthly allowance and a separate contract end date, I give each event its own entry so that both decisions remain visible.

The board puts the earliest dates first. Red covers overdue entries and everything due within seven days. Yellow extends through thirty days. Green covers later dates. Each card spells out the remaining time so a reader can understand it without distinguishing the colors. The monthly calendar answers a different question. Are several services going to need attention during the same busy week?

## The surprise hidden in February

Consider a monthly allowance that resets on January 31. February forces a choice because it has fewer days. Moving the reset to the last available day seems straightforward. The interesting question is what happens in March.

If the application saves the February result as the new starting point, the schedule can quietly drift. A service that should reset on March 31 might appear several days early. QuotaShelf keeps the original date and calculates each occurrence from that anchor. A short month can borrow its last day without changing the long-term schedule. The JSON download also preserves the anchor.

Another useful distinction emerged while thinking about an overdue trial. A recurring reset should advance after its date passes. A missed trial deadline should stay on the board until someone reviews it. Giving these events different behavior makes the red section useful even after a few days away.

## Implementation tips

The interface is a static single-page application built with React, TypeScript and Vite; the source is public at [github.com/lhgsjm/quotashelf-amplify](https://github.com/lhgsjm/quotashelf-amplify) with CI passing across 44 unit tests. I kept calendar arithmetic in pure functions so tests can supply a fixed reference date. The browser provides the local year, month and day. The calculation then maps date labels to UTC midnight coordinates for subtraction. This keeps a daylight saving transition from turning a calendar day into a fractional countdown.

One practical testing tip is to write down the exact days on either side of each color boundary. Seven and eight belong in different groups, as do thirty and thirty-one. Another is to put two records on the same date. A calendar that stores one value per day can look perfectly convincing until a second deadline silently replaces the first.

The demo uses dates relative to the day the examples are generated. That keeps a fresh visit useful weeks after recording a video. The personal shelf has a separate browser storage key. A reviewer can experiment and reset the fictional records without touching personal entries.

## Lessons and running costs

Keeping data in the browser removes the need for account setup during a short evaluation. It also creates a clear limitation. Clearing browser storage can erase the shelf, and another device has no automatic access to it. Export provides a readable snapshot. I wanted to know whether I could rebuild a working shelf from that snapshot on a different computer.

## A rehearsal for moving laptops

Suppose I am midway through a client project when I need to switch machines. I have filtered the board to show only design tools because the next deliverable is a prototype. There is one result. If I download my data now, how many records should travel with me?

That question changed the way I thought about search. The filter describes what I am doing this afternoon. My storage allowance still matters next week. I want a backup to include every entry on the active shelf, even the ones I have temporarily hidden. I also want the fictional services I used for practice to stay behind when I export my personal records.

To rehearse the move, I can download the demo, change a service name and then import the original file. Before replacing anything, QuotaShelf shows how many records are on the shelf and how many are coming in. I can cancel there. If I continue, the old name should return and the countdown should reflect the day I opened the file.

A useful variation is to open a copy of that file in a text editor and change the second date to February 29 in a common year. The importer identifies the offending row and field. The first entry stays exactly where it was, even if its replacement was perfectly valid. Checking the whole file before writing gives me a chance to repair the copy without having to reconstruct a half-finished move.

## Back to Friday

Now picture the same prototype review on a phone. Seven narrow columns leave little room for a long service name. At small widths the calendar becomes a list of occupied dates for the selected month. I can scan the names, see which decisions share a day and skip the blank weeks. If the month is empty, a short message tells me why there are no entries to read.

I still have to visit the design tool to export the prototype. Once I have done that, I can remove the trial after confirming its name. If the provider grants an extension, I can edit the existing date and keep the allowance description. Either way, the shelf reflects the outcome of a real decision.

## What it costs to run

QuotaShelf is live on AWS Amplify Gen 3 in `ap-southeast-2` at [quotashelf.amplify.app](https://quotashelf.amplify.app) (production deployment `a7lsah1042`, verified with HTTP 200), alongside the preview environment at [preview-kgbe--quotashelf.amplify.app](https://preview-kgbe--quotashelf.amplify.app) (deployment `eaxmowkyvw`). I deployed it through the Agent Toolkit for AWS `aws-amplify` skill using the Gen 3 CLI flow (`aws amplifygen3 create` and `aws amplifygen3 deploy`). Because both the demo and personal shelves stay in browser `localStorage` with JSON import and export, the site needs no backend services. It runs on the AWS Free plan with zero paid resources, $0 in hosting costs so far and the account's $100 in starting credits intact.

The most useful lesson was to preserve the decision behind each date. When the board says a trial ends tomorrow, the next action is concrete. Open the provider, save the work and decide whether the service still earns a place in the project.
