// This file runs only in the sandboxed data: frame. Nothing in the downloaded
// page is parsed or executed by Studio or the document that checked access.
addEventListener('message', event => {
    if (event.source !== parent || !(event.data instanceof Map)) return;
    mount(event.data).catch(() => {
        document.body.textContent = 'This build needs a local preview. Run crossbind app preview --web --snapshot with its ID.';
    });
}, { once: true });

const types = {
    js: 'text/javascript', mjs: 'text/javascript', css: 'text/css', json: 'application/json', wasm: 'application/wasm',
    svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp',
    avif: 'image/avif', ico: 'image/x-icon', woff: 'font/woff', woff2: 'font/woff2', ttf: 'font/ttf', otf: 'font/otf',
    mp4: 'video/mp4', webm: 'video/webm', mp3: 'audio/mpeg', ogg: 'audio/ogg', wav: 'audio/wav',
};

// A fixed virtual base resolves relative URLs in offline builds. No request to
// that host is made. Network access is also blocked by the frame policy.
const base = 'https://build.invalid/';
const text = bytes => new TextDecoder().decode(bytes);
function assets(files) {
    const urls = new Map();
    const type = path => types[path.split('.').pop().toLowerCase()] ?? 'application/octet-stream';
    function resolve(value, from = 'index.html') {
        const url = new URL(value, base + from);
        const path = url.pathname.slice(1);
        if (url.origin !== 'https://build.invalid' || !files.has(path)) return null;
        return path;
    }
    function css(source, from) {
        return source.replace(/url\(\s*(['"]?)([^'")\s]+)\1\s*\)/gi, (match, _, value) => {
            if (value.startsWith('#') || value.startsWith('data:')) return match;
            const path = resolve(value, from);
            return path ? 'url("' + blob(path) + '")' : 'none';
        });
    }
    function blob(path) {
        if (urls.has(path)) return urls.get(path);
        urls.set(path, '');
        const mime = type(path);
        const data = files.get(path);
        const body = mime === 'text/css' ? css(text(data), path) : data;
        const url = URL.createObjectURL(new Blob([body], { type: mime }));
        urls.set(path, url);
        return url;
    }
    function address(value) {
        const path = resolve(value);
        return path ? blob(path) : null;
    }
    async function fetchLocal(input, init = {}) {
        const path = resolve(input?.url ?? input);
        if (!path || (init.method ?? input?.method ?? 'GET') !== 'GET') throw new TypeError('This preview is offline.');
        return new Response(files.get(path), { headers: { 'Content-Type': type(path) } });
    }
    return { address, css, fetchLocal };
}

// Support single-page builds with bundled scripts and local styles, media and
// data. No server routes, service workers, cross-origin assets or page changes.
async function mount(files) {
    const { address, css, fetchLocal } = assets(files);
    const page = new DOMParser().parseFromString(text(files.get('index.html')), 'text/html');
    for (const element of page.querySelectorAll('base, meta[http-equiv], iframe, object, embed, link:not([rel=stylesheet])')) element.remove();
    for (const link of page.querySelectorAll('a, area')) {
        if (!link.getAttribute('href')?.startsWith('#')) link.removeAttribute('href');
        link.removeAttribute('target');
    }
    for (const style of page.querySelectorAll('style')) style.textContent = css(style.textContent);
    for (const item of page.querySelectorAll('[style]')) item.setAttribute('style', css(item.getAttribute('style')));
    for (const item of page.querySelectorAll('[srcset]')) item.removeAttribute('srcset');
    for (const item of page.querySelectorAll('[src], [poster], link[href]')) {
        for (const attr of ['src', 'poster', 'href']) {
            const value = item.getAttribute(attr);
            if (!value || value.startsWith('data:')) continue;
            const url = address(value);
            if (url) item.setAttribute(attr, url);
            else if (item.tagName === 'SCRIPT') throw new Error('Missing script');
            else item.removeAttribute(attr);
        }
    }
    const scripts = [...page.querySelectorAll('script')].filter(script =>
        ['', 'module', 'text/javascript', 'application/javascript'].includes(script.getAttribute('type') ?? ''));
    for (const node of [page.documentElement, page.body]) {
        const target = node === page.body ? document.body : document.documentElement;
        for (const { name, value } of node.attributes) target.setAttribute(name, value);
    }
    globalThis.fetch = fetchLocal;
    document.head.append(...page.head.childNodes);
    document.body.replaceChildren(...page.body.childNodes);
    // DOMParser creates inert scripts. Run them in document order in this frame only.
    for (const node of scripts) {
        const script = document.createElement('script');
        for (const { name, value } of node.attributes) script.setAttribute(name, value);
        script.textContent = node.textContent;
        const loaded = script.src || script.type === 'module' ? new Promise((resolve, reject) => {
            script.addEventListener('load', resolve, { once: true });
            script.addEventListener('error', reject, { once: true });
        }) : null;
        node.replaceWith(script);
        if (loaded) await loaded;
    }
}
