// Used by the Pairs People layout: how many places each
// group shows, and how a background line splits.

// How many places each group shows is "pairsOpen" in people-groups.json (at least
// that many, filled with empty places; 0 shows only the people listed). The
// "placeholders" number there is for the older layouts. A group with
// "hidden": true is left out of Pairs entirely.

// Each group with its places: a person, or null for an empty place.
export function withPlaces(groups: any[], order: string[]) {
  return order
    .map((id) => groups.find((g) => g.id === id))
    .filter((g) => g && !g.hidden)
    .map((g) => {
      const min = g.pairsOpen ?? g.placeholders;
      const n = Math.max(min, g.members.length);
      const places = Array.from({ length: n }, (_, i) => g.members[i] ?? null);
      const showTodo = g.members.length < min || g.members.some((p: any) => p.placeholder);
      return { g, places, showTodo };
    });
}

// "MAIA exec, prev @ Generator Residency" shows as two lines: where they are now,
// then the "prev" part under it.
export function orgLines(org: string) {
  const m = org.match(/^(.*?),\s*(prev\b.*)$/i);
  return m ? [m[1], m[2]] : [org];
}
