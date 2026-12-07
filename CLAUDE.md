# T-Minus website: rules for Claude

This is the one-page site for T-Minus: Generalist Bootcamp (called the Short-Timelines Generalist Bootcamp, STGB, until December 2026; the repo keeps the old name). Two people (Jason and Roman) build it, each with their own Claude. Follow these rules so the two don't collide.

## Stack
- Astro, static output, no UI framework, no CSS framework.
- All styling lives in `src/styles/global.css`. Change the tokens in `:root` before adding new colors, fonts or sizes.
- Type: one old-style serif for everything except buttons. The stack is Hoefler Text where the device has it (Apple), then EB Garamond (variable, self-hosted via `@fontsource-variable/eb-garamond`). Buttons and the deadline line under the hero button use the system sans.
- Visual direction: a pale lilac page with plum, berry and pink, and circles at every size, used as a halftone: circle size and spacing carry every gradient. No light blue anywhere. No hexagons anywhere. One even grid of dots runs under the page. In the hero, tiny faint scattered dots above an accelerating curve swell under it into big dark circles packed tight, with a pink band of smaller dots along the curve (`src/components/DotClimb.astro`); the four key facts sit in that dark field, and below them the dots shrink and thin out until the page is clear. At the foot of the page the grid comes back the other way: tiny scattered dots that grow and crowd together until they are big circles packed tight behind the FAQ and footer (`src/components/DotField.astro`). Both are SVG drawn by small scripts so they fit any screen. Why this program, Who should apply and Program are three big circles of different sizes packed into one cluster (biggest top left, Who to the right and lower, Program dark and below between them); each touches the other two with the same small gap, and their positions are worked out together in `--u` units in the CSS, so never move one on its own. `src/components/CirclePack.astro` fills the gaps around them with smaller and smaller pale circles. The copy in them has to stay short enough to fit the shape. On tablets the three circles stack; on phones each one is as tall as its section and runs off both sides. People sits in the open corner beside Program, with one wide row below; portraits are circles in a few sizes. The key facts and the FAQ circles are frosted glass, circles of different sizes set close like a packing: a see-through pale fill that blurs what is behind it, with a thin grayish-pink edge. The nav bar has a thin grayish-pink line under it. Buttons are pill shaped. The FAQ circles flip over to show the answer. Avoid empty space: fill gaps with content before adding height. No cards, no shadows. Letter-spaced capitals only in the nav, on the four key facts and on the FAQ questions.
- Deploys on Vercel from `main`. Every pull request gets a preview URL.

## Where things live
- `src/content/*.json` and `src/content/*.md`: every fact and every piece of copy.
- `src/pages/index.astro`: page layout only. It reads from the content files.
- `src/components/`: shared pieces (`Layout.astro`, `DotClimb.astro`, `DotField.astro`, `CirclePack.astro`, `PeopleGroup.astro`, `Todo.astro`).
- For a copy change, edit only the content files. Touch components or the page only for layout changes.
- `faq.json`: each entry has `q`, the question on the front of the circle (a complete sentence, shown in capitals; keep it to about 32 characters so it fits on three lines), and `a`, the answer on the back (keep it to about 120 characters). The only sign that they flip is the small turning arrow on each one; there is no instruction line.
- `people.json` and `people-groups.json`: each person has a `group` id that matches a group in `people-groups.json`. A group with nobody confirmed shows empty places and its `todo` line. A group's `place` is `side` (beside the Program circle, small portraits) or `wide` (its own full-width row, large portraits).
- Not on the page right now: `projects.json`, `timeline.json`, the `days` lists in `program.json`, and `closingTitle` and `closingText` in `site.json`. The sketch has no section for them. The files are kept so they can come back.

## Facts
- Never invent facts: dates, venue, cost, host, speakers, emails, numbers.
- A missing fact stays as a string starting with `TODO:`. The site highlights it in yellow so it shows up on previews.
- People in `people.json` render only when `"confirmed": true`. Do not flip that flag unless the person has agreed to be listed.
- Before launch, search for `TODO` and resolve every hit.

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
