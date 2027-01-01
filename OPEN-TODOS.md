# Open items

Facts the site still needs. None of these show on the page: each spot is left out (or left as it is) until the fact is known. When you fill one in, delete its line here.

## Removed from the page on Dec 9, 2026

- `src/content/faq.json`, "Who runs this?" answer. Shows in the FAQ hexagon of that name. Old text: `TODO: host organization.` (before "The bootcamp is organized by university group organizers from MAIA and AIST."). Needs: the host organization, if it should be named here (the footer already says "Fiscally sponsored by Kairos").
- `src/content/faq.json`, "Will I miss class?" answer. Shows in the FAQ hexagon of that name. Old text: `TODO: confirm wording.` (after the answer). Needs: someone to confirm the answer's wording ("We chose January 4 so most students at schools with strong AI safety groups miss little or no class.").
- `src/content/who.json`, last item. Shows in the Who should apply list. Old text: `TODO: confirm eligibility details (year of study, non-US students, prior Generator applicants).` Needs: the eligibility rules for year of study, non-US students and prior Generator applicants.
- `src/content/site.json`, `applySteps[1].date` (Work test). Shows under "Work test" in Application process. Old text: `TODO: date`. Needs: the work test date.
- `src/content/site.json`, `applySteps[2].date` (Interview). Shows under "Interview" in Application process. Old text: `TODO: date`. Needs: the interview dates.
- `src/content/site.json`, `applySteps[3].date` (Offers extended). Shows under "Offers extended" in Application process. Old text: `TODO: date`. Needs: when offers go out.
- `src/content/site.json`, `applySteps[4].date` (Cohort finalized). Shows under "Cohort finalized" in Application process. Old text: `TODO: date`. Needs: when the cohort is final.
- `src/content/people-groups.json`, `teachers.todo`. Showed in the Teachers and advisors title (rosette) or under the group (other layouts). Old text: `TODO: confirm teachers and advisors`. Needs: who the teachers and advisors are (none listed yet; the group shows empty places).
- `src/content/people-groups.json`, `organizers.todo`. Same spots for Organizers. Old text: `TODO: confirm organizers`. Needs: the full organizer list (Roman, Alice and Jason are listed; the group shows empty places for more).
- `src/content/people-groups.json`, `speakers.todo`. Same spots for Speakers. Old text: `TODO: confirm speakers`. Needs: the full speaker list (Nikola, Spencer, Parv and Sebastian are listed).
- People components (`PeopleRosette`, `PeopleComb`, `PeopleSlant`, `PersonText`): a person with an empty `org` used to show `TODO: organization or background`. Now nothing shows. Nobody listed has an empty `org` today.
- `astro.config.mjs`: comment `TODO: set site to the real domain once one is chosen.` Resolved: `site` is now `https://tminusbootcamp.org`.

## People: how to restore the full layout

On Dec 10, 2026 the home page switched to a temporary People setup (Jason): the Pairs layout, Speakers in one row and Organizers in the row under them, no empty places, and Teachers and advisors not shown. The setup before it is saved as the git tag `people-full-2026-12-10` (home page layout "rosette", with "comb", "slant" and "pairs" as previews).

- To bring back Teachers and advisors: in `src/content/people-groups.json` remove `"hidden": true` from the teachers group.
- To show empty places again in Pairs: set `pairsOpen` in `people-groups.json` (before: teachers 4, speakers 8, organizers 0).
- To put Teachers and advisors and Organizers side by side again in Pairs: set `"pairsStack": false` in `src/content/site.json`.
- To go back to the rosette on the home page: set `"peopleLayout": "rosette"` in `site.json`. The rosette, comb and slant layouts ignore `hidden` and `pairsOpen`.
- Adding a person is a content edit: add them to `src/content/people.json` with `"confirmed": true`.

## Resolved

- Apply link (Dec 10, 2026): `applyUrl` is the Airtable application form and `applyOpen` is true. The nav button reads "Apply now", the hero button "Apply for January" and the Application process button "Apply here"; all three open the form in a new tab.

## Placeholders that were never marked TODO (left as they are)

- `src/content/site.json`, `hostName: "Kairos"` (with `hostLabel` "Fiscally sponsored by" and `hostUrl`). Shows in the footer. Roman flagged it to confirm before launch.
- `src/content/people.json`, every person's `url` is empty (Roman, Alice, Jason, Nikola, Spencer, Parv, Sebastian). Their hexagons don't link anywhere. Needs: a website or LinkedIn for each, if wanted.
- `src/content/timeline.json`, first entry date `TODO: Dec 8, 2026`. Not on the page (the timeline isn't shown).

## FAQ: "What happens afterwards?"
Roman's full wording, kept for reference (too long for the back of a hexagon, so the site uses a shorter version):
"Students will use their knowledge to execute short-timelines projects at their universities. They will also have the opportunity to apply for funding from programs like BlueDot Rapid Grants."


## People: Project advisors (Dec 10)
- Sophie Kim: listed first in Project advisors (MATS and The Counterfactual), photo from Jason Dec 10.
- Jacob Cohen: added third in Project advisors (Ban RSI, prev @ MIRI), name, background and photo from Roman Dec 11. Ban RSI changed to Kairos Jan 1, 2027, at his request.
- Roman's PR #3 (Jacob Cohen) was merged Dec 11; its Vercel deploy was blocked because the repo is private and Roman is not on the Vercel team. Deployed by a push from Jason's account.

## Location (Dec 10)
- Public location is "Berkeley, California" (Jason, Dec 10).

## Speakers (Dec 12)
- Aryan Bhatt: added Dec 12 per Jason. Org line "Redwood Research" confirmed by Jason on Dec 12.
- Thomas Larsen: added Dec 12 per Jason. Org line "AI Futures Project" confirmed by Jason on Dec 12.

## Org names (Dec 18)
- "Nightingale Collective" is now "Nightingale" in every org line (three people). They rebranded (Roman, Dec 18).
