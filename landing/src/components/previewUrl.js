export function previewUrl({ demo, lang, platform, menu, embed }) {
    const query = new URLSearchParams();
    if (embed) query.set('embed', '1');
    if (menu) query.set('menu', '1');
    if (demo.sample) query.set('example', demo.sample);
    query.set('lang', lang);
    return `${demo.href}?${query}#${platform}`;
}
