/**
 * packAlbumItems
 * ─────────────────────────────────────────────────────────────────────────────
 * Pure function. Takes an ordered array of album items (each has `orientation`)
 * and returns an array of "row groups" that describe how to lay them out in a
 * 12-column grid without any leftover whitespace.
 *
 * Column allocations (out of 12):
 *   landscape  →  8 cols   (aspect 16/9)
 *   portrait   →  4 cols   (aspect 4/5)
 *
 * Packing rules (greedy, first-fit):
 *   – Try to fill a 12-col row exactly.
 *   – Valid combinations per row:
 *       [landscape]                 = 8  (with 4 empty → acceptable when next item is portrait)
 *       [landscape, portrait]       = 8 + 4  = 12  ✓
 *       [portrait,  landscape]      = 4 + 8  = 12  ✓
 *       [portrait,  portrait, portrait]  = 12       ✓
 *       [landscape, landscape]      = 16 → split: each landscape gets 6  ✓
 *       [portrait,  portrait]       = 8  → each portrait gets 6           ✓
 *
 *   – When a row can't be completed with the remaining items, expand the last
 *     item to fill the remaining columns.
 *
 * Each returned group:
 *   { items: [{ ...originalItem, colSpan: number }] }
 *
 * The CSS grid uses a 12-column layout; colSpan maps directly to grid-column.
 *
 * No layout constants live in the data file or CSS — only here.
 */

const COL_LANDSCAPE = 8;
const COL_PORTRAIT = 4;
const TOTAL_COLS = 12;

/**
 * @param {Array<{ id: string, orientation: 'landscape' | 'portrait', [key: string]: any }>} items
 * @returns {Array<{ items: Array<{ colSpan: number, [key: string]: any }> }>}
 */
export function packAlbumItems(items) {
    const rows = [];
    let i = 0;

    while (i < items.length) {
        const a = items[i];
        const b = items[i + 1];
        const c = items[i + 2];

        const aIsL = a.orientation === 'landscape';
        const bIsL = b?.orientation === 'landscape';
        const cIsL = c?.orientation === 'landscape';

        // ── Two landscapes in a row → give each 6 cols ─────────────────────────
        if (b && aIsL && bIsL) {
            rows.push({
                items: [
                    { ...a, colSpan: 6 },
                    { ...b, colSpan: 6 },
                ],
            });
            i += 2;
            continue;
        }

        // ── Landscape + portrait → 8 + 4 ───────────────────────────────────────
        if (b && aIsL && !bIsL) {
            rows.push({
                items: [
                    { ...a, colSpan: COL_LANDSCAPE },
                    { ...b, colSpan: COL_PORTRAIT },
                ],
            });
            i += 2;
            continue;
        }

        // ── Portrait + landscape → 4 + 8 ───────────────────────────────────────
        if (b && !aIsL && bIsL) {
            rows.push({
                items: [
                    { ...a, colSpan: COL_PORTRAIT },
                    { ...b, colSpan: COL_LANDSCAPE },
                ],
            });
            i += 2;
            continue;
        }

        // ── Three portraits → 4 + 4 + 4 ────────────────────────────────────────
        if (b && c && !aIsL && !bIsL && c.orientation === 'portrait') {
            rows.push({
                items: [
                    { ...a, colSpan: 4 },
                    { ...b, colSpan: 4 },
                    { ...c, colSpan: 4 },
                ],
            });
            i += 3;
            continue;
        }

        // ── Two portraits → 6 + 6 ──────────────────────────────────────────────
        if (b && !aIsL && !bIsL) {
            rows.push({
                items: [
                    { ...a, colSpan: 6 },
                    { ...b, colSpan: 6 },
                ],
            });
            i += 2;
            continue;
        }

        // ── Solo landscape → full width 12 ─────────────────────────────────────
        if (aIsL) {
            rows.push({ items: [{ ...a, colSpan: TOTAL_COLS }] });
            i += 1;
            continue;
        }

        // ── Solo portrait (last item) → expand to 6 cols ───────────────────────
        rows.push({ items: [{ ...a, colSpan: 6 }] });
        i += 1;
    }

    return rows;
}