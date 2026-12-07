# T-Minus website

One-page site for T-Minus: Generalist Bootcamp (formerly the Short-Timelines Generalist Bootcamp, STGB). Built with [Astro](https://astro.build).

## Run it locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # production build into dist/
```

## Edit content

All copy and facts are in `src/content/`. Anything still undecided is a `TODO:` string and shows highlighted on the page.

| File | What it holds |
| --- | --- |
| `site.json` | Name, hero headline, tagline, dates, location, cost, apply URL, deadline, contact, host |
| `about.md` | "Why this program" paragraphs |
| `who.json` | "Who should apply" bullets |
| `program.json` | Week 1 and Week 2 summaries and day topics |
| `projects.json` | Example project areas |
| `timeline.json` | Application and program dates |
| `faq.json` | FAQ: the question on each hexagon and the answer on its back |
| `people.json` | People (shown only when `confirmed` is true), each with a `group` |
| `people-groups.json` | The People groups: teachers and advisors, speakers, organizers and TAs |

To open applications: set `applyUrl` to the form link and `applyOpen` to `true` in `site.json`.

See `CLAUDE.md` for the rules both Claudes follow.

## Deploy

Import this repo in Vercel (framework preset: Astro). Note: Vercel's free Hobby plan does not deploy commits from more than one person on a private repo. Either make the repo public, use Vercel Pro, or use another host.
