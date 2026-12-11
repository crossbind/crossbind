// The items of a one-row switch that show in `room` px: all of them where they fit; else all but the last one that is
// not the current page's (the tutorial on a guide or reference page, the reference on the tutorial's); else none.
export function fitRow(items, current, room, gap) {
    const need = (row) => row.reduce((sum, { width }) => sum + width, 0) + gap * (row.length - 1);
    if (need(items) <= room) return items.map(({ id }) => id);
    const spare = items.findLast(({ id }) => id !== current);
    const rest = items.filter((item) => item !== spare);
    return need(rest) <= room ? rest.map(({ id }) => id) : [];
}
