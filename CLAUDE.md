# T-Minus website: rules for Claude

This is the one-page site for T-Minus: Generalist Bootcamp (called the Short-Timelines Generalist Bootcamp, STGB, until December 2026; the repo keeps the old name). Two people (Jason and Roman) build it, each with their own Claude. Follow these rules so the two don't collide.

## Stack
- Astro, static output, no UI framework, no CSS framework.
- All styling lives in `src/styles/global.css`. Change the tokens in `:root` before adding new colors, fonts or sizes.
- Type: one old-style serif for everything except buttons. The stack is Hoefler Text where the device has it (Apple), then EB Garamond (variable, self-hosted via `@fontsource-variable/eb-garamond`). Buttons and the deadline line under the hero button use the system sans.
- Visual direction ("orbits"): a pale lilac page with plum, berry and pink, and a few circles with a lot of air around them, in the spirit of lateralworkshop.org and generatorresidency.org. No light blue anywhere, and no hexagons. In the hero a sparse run of circles climbs an accelerating curve (`src/components/OrbitClimb.astro`, SVG drawn by a small script so it fits any screen and keeps clear of the text): tiny pale outlines far apart at the left, then bigger and darker filled circles whose gaps close up, like time compressing, ending in a plum circle with two faint rings. A dotted hairline traces the curve. The four key facts are frosted-glass circles of different sizes, each at its own height, over two big soft circles (lilac and pink). Frosted glass means a see-through pale fill that blurs what is behind it, with a thin grayish-pink edge, as on the nav bar. The nav bar has a thin grayish-pink line under it. Why this program, Who should apply and Program each sit inside a big outline circle (left, right, left) with uneven gaps; each ring carries one small filled "planet" on its edge, bigger on each ring. The three sizes are set together as `--d1`, `--d2`, `--d3` on `.orbits`, so change them together; the copy in them has to stay short enough to fit the circle. Below 1100px the rings stack; on phones each heading sits in a small ring of its own with the copy below. People sits beside the Program circle, with one wide row below; portraits are circles. The FAQ is frosted-glass circles of different sizes over three big soft circles (the only artwork at the foot); they flip over to show the answer. The footer sits on the page color. No cards, no shadows. Letter-spaced capitals only in the nav, on the four key facts and on the FAQ questions.
- Deploys on Vercel from `main`. Every pull request gets a preview URL.

## Where things live
- `src/content/*.json` and `src/content/*.md`: every fact and every piece of copy.
- `src/pages/index.astro`: page layout only. It reads from the content files.
- `src/components/`: shared pieces (`Layout.astro`, `OrbitClimb.astro`, `PeopleGroup.astro`, `Todo.astro`).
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
