# Guide for Claude

Akiko & Brandon's trip itineraries: React 19, TypeScript, Vite, Tailwind CSS v4.
[README.md](README.md) explains the data format and how to add a trip. This file
covers how to work here.

## Running the code

- Use the Node version in `.nvmrc` and Yarn 1. In a non-interactive shell, load
  nvm first: `. ~/.nvm/nvm.sh && nvm use`.
- `yarn install --frozen-lockfile`, then `yarn dev` (http://localhost:5173, hot
  reload). Check whether it is already running before starting another.
- There are no tests. Before saying a change is done, run `npx tsc -b` and
  `yarn lint`; before a commit, `yarn build`. Lint has some known warnings; add
  no new ones. `dist/` is ignored by git.
- Say what was and wasn't checked. A passing typecheck is not a look at the page.

## Writing trips

Fukui and Matsumoto (`fukui-2026.ts`, `matsumoto-2026.ts`) are the model for
every other trip. Read them first.

- **Both languages, saying the same thing.** Every text has `en` and `ja`. The
  English follows the Japanese closely in natural English; neither adds or drops
  anything. Don't change Japanese that is already liked without being asked.
- **Day titles** name the day's highlight, e.g. かにまつりの一日 / "A day at the
  crab festival". Not "Another dinner", and nothing cryptic.
- **Day summaries** are two to four warm, plain sentences that follow the day in
  order. Leave out clock times, prices and booking details.
- **Schedule blocks have no descriptions.** Give a title, the place, `map` and
  `link`. Only journeys have a `note`, and it lists just the route and lines: no
  fares, frequencies or advice.
- **Block titles are plain**: the shared `SIGHTSEEING`, `LUNCH`, `DINNER` and so
  on, with the place in `location`. Attractions, shows and festivals go by name.
- **Theme parks are one block** for the whole visit, unless the rides are listed.
- **Practical details** (bookings, opening hours, entry cards, what is still to
  settle) go in the comment at the top of the trip's file.
- **Don't invent anything.** Look up places, hours and trains. If something can't
  be confirmed, say so in that comment and in the reply. Leave out a place that
  hasn't been named rather than choosing one.
- When a time changes, move what follows so nothing overlaps, and check that the
  summaries still match the schedule.
- Every block's `map` needs its coordinates in `src/data/places.ts`, except on
  journeys. Update the README's trip lists when adding a trip.

## Managing the code

- Leave changes uncommitted for review on the local app. Commit, push or open a
  PR only when asked.
- Never commit to `main`. Branch from an up-to-date `main` with a short
  descriptive name, and open the PR against `main`.
- Check open PRs before editing a trip, and point out any that touch the same
  text. If a branch's PR grows, update its title and description.
- Commit titles are plain sentences that say what changes for the trip, e.g.
  "Spend 20 March at Legoland, and take the 14:09 shinkansen home from Fukui".
- Merging and closing PRs is the user's call. When asked to clean up afterwards,
  confirm the PR's state, update `main`, and delete only that work's branches
  and temporary files.
- Keep booking references, passport details and other private data out of the repo.
