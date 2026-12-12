# T-Minus website: rules for Claude

This is the one-page site for T-Minus: Generalist Bootcamp (called the Short-Timelines Generalist Bootcamp, STGB, until December 2026; the repo keeps the old name). Two people (Jason and Roman) build it, each with their own Claude. Follow these rules so the two don't collide.

## Stack
- Astro, static output, no UI framework, no CSS framework.
- All styling lives in `src/styles/global.css`. Change the tokens in `:root` before adding new colors, fonts or sizes.
- Type: one old-style serif for everything except buttons. The stack is Hoefler Text where the device has it (Apple), then EB Garamond (variable, self-hosted via `@fontsource-variable/eb-garamond`). Buttons and the deadline line under the hero button use the system sans.
- Visual direction: a pale lilac page with plum, berry and pink, and hexagons at every size. No light blue anywhere. One grid of small hexagons runs under the page. In the hero it fills in under an accelerating curve (`src/components/HexClimb.astro`); the four key facts sit in the dark field at its foot, and the field fades out below them. At the foot of the page the grid comes back as a halftone: tiny, faint, scattered dots that grow and crowd together until they are full hexagons packed solid behind the FAQ and footer (`src/components/HexField.astro`). Both are SVG drawn by small scripts so they fit any screen. No loose decorative hexagons anywhere else. The key facts and the FAQ hexagons are the same frosted glass as the nav bar: a see-through pale fill that blurs what is behind it, with a thin grayish-pink edge. The nav bar has a thin grayish-pink line under it. Why this program, Who should apply, Program and Apply are four big hexagons set like honeycomb and running off the sides of the page (left, right, left, right). Why this program is only the bottom half of a hexagon and Apply, its mirror, only the top half. The gap between any two of them is the same everywhere, which the CSS works out from the page width, so never move one on its own. The copy in them has to stay short enough to fit the shape. People sits under the four hexagons: Teachers and advisors on the left, Speakers on the right, Organizers and TAs centered below. The FAQ hexagons flip over to show the answer. Avoid empty space: fill gaps with content before adding height. No cards, no shadows. Letter-spaced capitals only in the nav, on the four key facts and on the FAQ questions.
- Deploys on Vercel from `main`. Every pull request gets a preview URL.

## Where things live
- `src/content/*.json` and `src/content/*.md`: every fact and every piece of copy.
- `src/pages/index.astro`: page layout only. It reads from the content files.
- `src/components/`: shared pieces (`Layout.astro`, `HexClimb.astro`, `HexField.astro`, `PeopleGroup.astro`, `Todo.astro`).
- For a copy change, edit only the content files. Touch components or the page only for layout changes.
- `faq.json`: each entry has `q`, the question on the front of the hexagon (a complete sentence, shown in capitals; keep it to about 32 characters so it fits on three lines), and `a`, the answer on the back (keep it to about 120 characters). The only sign that they flip is the small turning arrow on each one; there is no instruction line.
- `people.json` and `people-groups.json`: each person has a `group` id that matches a group in `people-groups.json`. A group with nobody confirmed shows empty places and its `todo` line. An entry with `"placeholder": true` is a stand-in photo for layout: it shows like a confirmed person (no highlight), carries a `todo` field so a search for TODO finds it, and must be replaced or deleted before launch. Where each group sits is set in `global.css` by its id (`.pg-<id>`); the `place` field is no longer used.
- People (Dec 10, 2026): the home page temporarily uses `"pairs"` with `"pairsStack": true` (Speakers, then Project advisors, then Organizers, each group in its own row band, no empty places, Teachers and advisors hidden by `"hidden": true` in `people-groups.json`). How to restore the full setup is in `OPEN-TODOS.md`.
- People has three layouts, picked by `peopleLayout` in `site.json`: `"rosette"` (the main one, `src/components/PeopleRosette.astro`: each group is a flower of flat hexagons around its title), `"comb"` (`PeopleComb.astro`: three clusters on one pointy-top honeycomb, Organizers in a triangle under the heading) and `"slant"` (`PeopleSlant.astro`: three columns whose left edges run at 60 degrees, like the big hexagons). Preview the other two at `/people-comb` and `/people-slant` without changing the switch. One more option, `"pairs"` (`PeoplePairs.astro`: each person a photo hexagon joined to a hexagon in the group color holding the name and bio, every second row half a cell over so the rows nestle; plum organizers, berry speakers, pink teachers and advisors), previewed at `/people-pairs`; how many places it keeps open is in `src/scripts/people-places.ts`. `"side"` (the first layout, rows under each title, `PeopleGroup.astro`) still works as a plain fallback. In all three, when the section scrolls into view the leftmost and rightmost people show first and the rest wake up after them, farther ones later (the rosette has its own script; comb and slant share `src/scripts/people-wake.ts`). Each person has `org` (a short organization or background line, shown on hover; the rosette also shows the last name only on hover) and `url` (website or LinkedIn; the person links there in a new tab once set), and an optional `focus` (CSS object-position for the photo crop). Leave `org` and `url` empty until real values exist; never invent them. Where each place sits is in the `LAYOUT` table at the top of the rosette and comb components; the slant layout fills its columns in order.
- Not on the page right now: `projects.json`, `timeline.json`, the `days` lists in `program.json`, and `closingTitle` and `closingText` in `site.json`. The sketch has no section for them. The files are kept so they can come back.

## Facts
- Never invent facts: dates, venue, cost, host, speakers, emails, numbers.
- A missing fact stays as a string starting with `TODO:`. The site highlights it in yellow so it shows up on previews.
- People in `people.json` render only when `"confirmed": true`. Do not flip that flag unless the person has agreed to be listed.
- Before launch, search for `TODO` and resolve every hit.
- For now (Jason, Dec 9, 2026): open items are tracked in `OPEN-TODOS.md` at the repo root and are not shown on the page. Leave a missing fact out of the content (empty string or no line) and add it to that file, instead of writing a `TODO:` string the site would highlight.

## Writing style
- No em dashes. Use commas, colons, periods or parentheses.
- Sentence case headings. Short sentences. Plain words.
- Keep the page short, like lateralworkshop.org and dcminiconf.com.

## Workflow
- Never push directly to `main`.
- One section or task per branch. Name branches `<person>/<topic>`, for example `jason/faq` or `roman/hero`.
- Pull `main` before starting a branch.
- Run `npm run build` and make sure it passes before opening a PR.
- Open a PR; the other person checks the Vercel preview link, then merges.
- If two branches touch the same content file, merge the first one and rebase the second.
- Design exploration: see `design/PROCESS.md`. Variant branches are named `design/<round>/<variant>`, are never merged directly, and are deleted once the chosen design lands through a normal `<person>/<topic>` PR.
