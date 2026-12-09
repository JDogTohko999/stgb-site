# People placement: three more options (Dec 8)

Jason asked for People layouts with more tasteful, dynamic hexagon placement, where the group (organizer, teacher or advisor, speaker) is obvious, name and bio sit where the eye expects them, everything is visible without hover where possible, and mobile is solid.

All three keep what is already approved: bio in italics under the name, the "prev ..." part on its own line, cells link to `url`, faces upright and filling the hexagon, the wake-up fade-in (off with reduced motion). Places: 3 organizers (Roman, Alice, Jason), at least 4 teachers and advisors, at least 8 speakers. Empty places use the existing TODO lines. Colors only from `:root`: plum for organizers, berry for speakers, pink for teachers and advisors.

## A. Strips (`/people-strips`, `"peopleLayout": "strips"`)

Each group is one horizontal strip of flat-top hexagons that zigzag up and down by half a cell, so neighbours share slanted edges. The strip starts with a solid title cell in the group's color. A raised cell has its name and bio above it; a lowered cell has them below, so the text always sits in the open space next to its own hexagon.

```
        Nikola        .         .          .
       Nightingale
 ____   ____         ____       ____
/SPKR\ /pic \ ____  /    \ ____/    \ ____
\____/ \____//    \ \____//    \____//    \
             \____/       \____/     \____/
             name          name       name
```

Speakers get the full top strip; Teachers and advisors and Organizers share the second. On a phone each strip folds into a two-column honeycomb (right column half a cell lower) with names under each hexagon.

Different from the existing three: one line per group read left to right, text above and below rather than inside the cell (Rosette, Clusters) or beside it (Slanted).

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

## C. Frames (`/people-frames`, `"peopleLayout": "frames"`)

Each group sits inside one large outlined flat-top hexagon, the same shape as the big section panels above (thin edge, pale fill). People inside are small pointy-top hexagons with name and bio under each. The frame for Speakers is the largest; Teachers and advisors and Organizers sit beside it, the three frames nested like the panels above.

```
   _________          ______
  / Speakers\        /Teachers\
 /  o  o  o  \      / o    o   \
 \  o  o  o  /      \ o    o   /
  \__o__o___/        \________/
          ______
         /Organizers\
         \ o  o  o  /
```

On a phone the frames stack, each full width, flat top and bottom cut like the panels above.

Different: the group is a container, so membership is shown by enclosure, echoing the four big hexagons.
