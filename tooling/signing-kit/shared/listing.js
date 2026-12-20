// Stored with the revision so the digest covers the listing and branding too.
const text = (maxLength) => ({ type: 'string', maxLength });
export const listingSchema = {
    type: 'object', additionalProperties: false, minProperties: 1,
    properties: {
        title: text(30), short: text(80), description: text(4000), notes: text(500),
        color: { type: 'string', pattern: '^#[a-fA-F0-9]{6}$' },
        mark: { type: 'string', maxLength: 3, pattern: '^[A-Za-z0-9]{1,3}$' },
    },
};

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", apos: "'", nbsp: ' ' };
const decoded = (text) => text.replace(/&(amp|lt|gt|quot|#39|apos|nbsp);/g, (_, name) => ENTITIES[name]);
// What a person reads on the page: no head, script, style or note.
const textOf = (html) => decoded(html.replace(/<!--[\s\S]*?-->/g, ' ').replace(/<(head|script|style|template)\b[\s\S]*?<\/\1\s*>/gi, ' ')
    .replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();
const describedAs = (html) => decoded(html.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i)?.[1] ?? '').trim();
// A text cut to a store's limit at the last word that fits, which says that it was cut.
function clipped(text, limit) {
    const chars = Array.from(text);
    if (chars.length <= limit) return text;
    const kept = chars.slice(0, limit - 1).join('');
    const atWord = kept.replace(/\s+\S*$/, '').replace(/[\s,.;:·-]+$/, '');
    return `${atWord.length > 0 && kept.length - atWord.length < limit / 2 ? atWord : kept}…`;
}

export function listingOf(files, name, revision) {
    const custom = files['store.json'] ? JSON.parse(files['store.json']) : {};
    const summary = textOf(files['index.html']);
    const title = custom.title || Array.from(name).slice(0, 30).join('');
    return {
        title, short: custom.short || clipped(describedAs(files['index.html']) || summary || name, 80),
        description: custom.description || clipped(summary || name, 4000),
        notes: custom.notes || (revision === 1 ? 'First release of ' + title : title + ' · revision ' + revision),
        color: custom.color || '#006952', mark: custom.mark || Array.from(title)[0].toUpperCase(),
    };
}
