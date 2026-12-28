// Keep the tutorial's order within Console. An English name, package or linked
// project id should still find its example on a translated page.
function fold(text) {
    return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('ı', 'i');
}

export function exampleGroups(apps, samples, query, { t }) {
    const needle = fold(query.trim());
    const words = needle.split(/\s+/);
    const groups = [
        { id: 'apps', title: t('Apps'), items: apps },
        { id: 'console', title: t('Console'), items: samples },
    ];
    return groups.map(({ id, title, items }) => {
        const entries = [];
        for (const item of items) {
            const label = t(item.title);
            const text = fold([title, id, label, item.title, item.id, ...item.project.packages].join(' '));
            if (!words.every(word => text.includes(word))) continue;
            const entry = { id: item.id, label };
            // Enter selects the first result. Prefer SQLite itself to examples using its package.
            if ([item.id, item.title, label].some(value => fold(value) === needle)) entries.unshift(entry);
            else entries.push(entry);
        }
        return { id, title, entries };
    }).filter(group => group.entries.length);
}
