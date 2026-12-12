# Design process: briefs, variants, pick one

A repeatable way for Jason (or Roman) to give design direction in a few lines,
get several real, built variants back, and pick one.

## 1. Write a brief
Copy `design/briefs/TEMPLATE.md` to `design/briefs/YYYY-MM-DD-<round>.md` and
fill in what you care about. Or just tell Claude in chat; it writes the brief
for you and commits it. A round is one question, for example `circles`.

## 2. Claude makes the variants in parallel
- Claude pulls `main`, then starts one subagent per variant. Each works in its
  own git worktree and pushes its own branch:
  `design/<round>/<variant>`, for example `design/circles/a-climb`.
- Every variant starts from the same fresh `main` and follows `CLAUDE.md`,
  except where the brief says otherwise.
- Variants only change layout and style. They never change facts or copy.
- Design branches are for looking at, not for merging.

## 3. Compare
```sh
npm run design:compare -- <round>            # build + screenshot every variant
npm run design:compare -- <round> --serve    # same, and keep each one live
```
This checks out each `design/<round>/*` branch into `.design-review/` (your
working copy is untouched), builds it, screenshots desktop and mobile with
Chrome if it is installed, and writes `.design-review/<round>/index.html`, a
side-by-side gallery. With `--serve`, every variant also runs live on its own
port (4400, 4401, ...). Once Vercel is connected, each design branch also gets
its own preview URL.

## 4. Pick, mix, or go again
Reply with the variant name ("b"), a mix ("b's hero with a's sections"), or
notes for another round. Claude then:
- makes a normal branch `<person>/<topic>` off fresh `main` with the chosen
  design (or the mix),
- opens a pull request; the other person checks the preview, then merges,
- deletes the round's `design/<round>/*` branches once the PR is merged.

## Etiquette
- Always `git pull` on `main` before starting anything.
- Never push to `main`; everything lands through a pull request.
- If a round changes the visual direction, the PR also updates the design
  rules in `CLAUDE.md`, and says so in the PR description so the other person
  sees it.
