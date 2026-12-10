// A book of the docs, the Guide or the Reference: its sidebar groups in reading order, from which each page's address,
// prev/next, the search index, the prerender routes and the sitemap all derive, so a new page is one import plus one
// entry. Node imports it (vite.config.js reads the pages), so it holds no JSX and no CSS.
export function bookOf(id, base, sections) {
    // Directory-style addresses, as the static host serves them: /guide/quick-start/ is guide/quick-start/index.html.
    const href = (slug = '') => (slug ? `${base}/${slug}/` : `${base}/`);
    const groups = sections.map((section) => ({
        label: section.label,
        pages: section.pages.map((page) => ({
            ...page,
            book: id,
            section: section.label,
            path: page.slug ? `${base}/${page.slug}` : base,
            href: href(page.slug),
        })),
        // A group's links are sidebar entries for pages outside the book.
        links: section.links ?? [],
    }));
    const pages = groups.flatMap((group) => group.pages);
    const neighbours = (page) => {
        const index = pages.findIndex((candidate) => candidate.path === page.path);
        return {
            prev: index > 0 ? pages[index - 1] : null,
            next: index >= 0 && index < pages.length - 1 ? pages[index + 1] : null,
        };
    };
    return { id, href, sections: groups, pages, neighbours };
}
