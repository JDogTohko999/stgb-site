// Shared by the newer People layouts (Strips, Pairs, Frames): how many places each
// group shows, and how a background line splits.

// Places each group keeps open, whatever "placeholders" says in people-groups.json
// (that number is for the older layouts). Organizers show only the people listed.
export const MIN: Record<string, number> = { organizers: 0, teachers: 4, speakers: 8 };

// Each group with its places: a person, or null for an empty place.
export function withPlaces(groups: any[], order: string[]) {
  return order
    .map((id) => groups.find((g) => g.id === id))
    .filter(Boolean)
    .map((g) => {
      const min = MIN[g.id] ?? g.placeholders;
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
