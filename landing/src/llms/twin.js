// Where a page's Markdown twin sits: its address plus .md (/guide/x/ -> /guide/x.md, /tr/ -> /tr.md), and the home
// page's, whose address has no name to add it to, at /index.md. The build writes it there and functions/_middleware.js
// serves it at the page's own address. Imported by the middleware, so it imports nothing.
export function twinPath(path) {
    return `${path.replace(/\/+$/, '') || '/index'}.md`;
}
