# People placement: three more options (Dec 8)

Strips and Frames were also built, then dropped on Dec 9; they are in git history. Pairs has since changed: each pair is now one joined double hexagon in straight rows, with no half-cell offset. Later on Dec 9 the rows were nested (every second row half a cell over, rows nestling with an even gap), and that is now the only Pairs layout.

Jason asked for People layouts with more tasteful, dynamic hexagon placement, where the group (organizer, teacher or advisor, speaker) is obvious, name and bio sit where the eye expects them, everything is visible without hover where possible, and mobile is solid.

All three keep what is already approved: bio in italics under the name, the "prev ..." part on its own line, cells link to `url`, faces upright and filling the hexagon, the wake-up fade-in (off with reduced motion). Places: 3 organizers (Roman, Alice, Jason), at least 4 teachers and advisors, at least 8 speakers. Empty places use the existing TODO lines. Colors only from `:root`: plum for organizers, berry for speakers, pink for teachers and advisors.

## B. Pairs (`/people-pairs`, `"peopleLayout": "pairs"`)

Each person is two pointy-top hexagons that share a vertical edge: the photo, and next to it a hexagon in the group's color holding the name and bio. Pairs sit in brick rows, each row offset by half a cell, so the whole group is one honeycomb. The group title is set above its block.

```
 /\    /\    /\    /\
|pic||Name||pic||Name|
 \/    \/    \/    \/
    /\    /\    /\    /\
   |pic||Name||pic||Name|
    \/    \/    \/    \/
```

Speakers on top; Teachers and advisors and Organizers side by side below. On a phone each pair is one row, and rows alternate a half cell left and right.

Different: the bio lives in a hexagon of its own, and the cell's color tells the group even with no title in sight.
