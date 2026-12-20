import { resolveTokens, strands } from '../../../landing/src/brand.js';
import { jsonResponse, SECURITY_HEADERS } from './http.js';

const variables = (mode) => Object.entries(resolveTokens(mode))
    .filter(([, value]) => typeof value === 'string')
    .map(([name, value]) => '--' + name + ':' + value).join(';');

const face = (family, name, weight) => ['latin', 'latin-ext'].map((range) =>
    `@font-face{font-family:"${family}";font-style:normal;font-weight:${weight};font-display:swap;
src:url("/ui/${name}-${range}-${weight}-normal.woff2") format("woff2");${range === 'latin' ? '' : 'unicode-range:U+0100-024F,U+1E00-1EFF;'}}`).join('\n');

// A display preference shared only by the Cloud surfaces of the same environment.
// Sandboxed screenshot pages can toggle locally but cannot access cookies.
export const themeScript = `(function(){
    const root=document.documentElement;
    const name=location.hostname.includes('-staging.')?'cb_ui_staging':'cb_ui';
    function set(dark){
        root.dataset.theme=dark?'dark':'light';
        document.querySelector('[data-theme-toggle]')?.setAttribute('aria-pressed',String(dark));
    }
    function read(){
        try{set(document.cookie.split('; ').includes(name+'=dark'))}catch{}
    }
    read();
    addEventListener('pageshow',read);
    document.addEventListener('click',e=>{
        if(!e.target.closest('[data-theme-toggle]'))return;
        set(root.dataset.theme!=='dark');
        try{document.cookie=name+'='+root.dataset.theme+'; Path=/; SameSite=Lax; Max-Age=31536000'+
            (location.hostname.endsWith('.crossbind.dev')?'; Secure; Domain=crossbind.dev':'')}catch{}
    });
})();`;

export const head = (nonce) => `<link rel="icon" type="image/svg+xml" href="/ui/favicon.svg">
<link rel="stylesheet" href="/ui/brand.css">
<script${nonce ? ' nonce="' + nonce + '"' : ''} src="/ui/theme.js"></script>`;

const strandsMark = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke-width="3.8" stroke-linecap="round" aria-hidden="true">
<defs><linearGradient id="cb-strand" x1="4" y1="4" x2="20" y2="20" gradientUnits="userSpaceOnUse">
<stop stop-color="var(--blue)"/><stop offset="1" stop-color="var(--violet)"/></linearGradient></defs>
<path d="${strands.under}" stroke="url(#cb-strand)"/><path d="${strands.over}" stroke="var(--accent)"/></svg>crossbind Cloud`;
const themeButton = `<button type="button" class="square" data-theme-toggle aria-label="Dark theme" title="Switch theme">
<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
<path class="moon" d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
<g class="sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></g></svg>
</button>`;

// The header of the pages the Worker writes; the panel draws the same one, with its menus, from panel/src/Header.jsx.
export function header(home = '/', nav = '') {
    const brand = home ? `<a class="brand" href="${home}">${strandsMark}</a>` : `<span class="brand">${strandsMark}</span>`;
    return `<header class="top">${brand}${nav}<span class="grow"></span>${themeButton}</header>`;
}

// A part of a page as the panel draws its rows (panel/src/Rows.jsx): what it is at the left, what to do at the right.
export const row = (title, hint, body) => `<section class="row"><div><h2>${title}</h2><p>${hint}</p></div><div>${body}</div></section>`;

// The landing's look (landing/src/styles.css and its components) for every Cloud page, the panel included.
export const brandCSS = `
${[400, 500, 600, 700].map((weight) => face('Geist Sans', 'geist', weight)).join('\n')}
${face('Geist Mono', 'geist-mono', 400)}
:root{color-scheme:light;${variables('light')};--page-x:max(24px,calc((100% - 1440px) / 2));--content-x:calc(var(--page-x) + 49px);--tint:color-mix(in srgb,var(--accent) 8%,var(--bg))}
:root[data-theme=dark]{color-scheme:dark;${variables('dark')}}
*{box-sizing:border-box}
[hidden],html:not([data-theme=dark]) .sun,[data-theme=dark] .moon{display:none!important}
html{background:var(--bg)}
body{margin:0;color:var(--text);background:var(--bg);font:15px/1.5 var(--sans);-webkit-font-smoothing:antialiased;overflow-wrap:anywhere}
svg{flex:none}
a{color:var(--accentText);text-underline-offset:3px}
h1,h2,h3,p{margin:0}
h1{font-size:clamp(30px,3.2vw,40px);line-height:1.1;letter-spacing:-.045em;font-weight:600}
h2{font-size:20px;letter-spacing:-.025em;line-height:1.3;font-weight:600}
p{color:var(--textDim)}
strong,b{font-weight:600;color:var(--text)}
code,pre{font-family:var(--mono);font-size:13px}
label,legend{font-size:14px;font-weight:500}
label{display:grid;gap:7px;min-width:0}
label:has(input[type=checkbox]){display:flex;align-items:center;gap:10px}
input,select,textarea{font:inherit;min-width:0;max-width:100%;padding:0 14px;border-radius:10px;border:1px solid var(--borderStrong);color:var(--text);background:var(--panel);transition:border-color .15s}
input:not([type=checkbox],[type=radio]),select{height:44px;width:100%}
input:is([type=checkbox],[type=radio]){margin:0;padding:0;width:17px;height:17px;flex:none;accent-color:var(--accent)}
input[type=file]{padding:10px 14px}
textarea{padding:12px 14px;width:100%}
input:hover,select:hover,textarea:hover{border-color:var(--textMuted)}
input::placeholder,textarea::placeholder{color:var(--textMuted);opacity:1}
button,.button,a[download]{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 18px;border-radius:10px;border:1px solid var(--borderStrong);background:var(--pillBg);color:var(--text);font:600 14px/1.2 var(--sans);text-decoration:none;cursor:pointer;transition:border-color .15s}
button:hover,.button:hover,a[download]:hover{border-color:var(--textMuted)}
.primary{background:var(--buttonBg);border-color:var(--buttonBg);color:var(--buttonText)}
.primary:hover{background:color-mix(in srgb,var(--buttonBg) 84%,var(--bg));border-color:transparent}
.danger,[action="/account/delete"] button,[data-remove]{color:var(--warn)}
.danger:hover,[action="/account/delete"] button:hover,[data-remove]:hover{border-color:var(--warn);background:color-mix(in srgb,var(--warn) 7%,var(--bg))}
button:disabled,button[aria-disabled=true]{opacity:.5;cursor:default}
.square{width:32px;height:32px;min-height:32px;padding:0;border-radius:8px;border-color:var(--border);background:var(--panel);color:var(--textDim);flex:none}
.square:hover{color:var(--text)}
:focus-visible{outline:2px solid var(--blue);outline-offset:2px}
.top{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:8px;height:75px;padding:0 var(--content-x);border-bottom:1px solid var(--border);background:var(--bg);font-size:14px}
.top a:not(.brand){padding:7px 14px;border-radius:8px;color:var(--textDim);text-decoration:none}
.top a:not(.brand):hover{color:var(--text);background:var(--pillBg)}
.top nav{display:flex;align-items:center;gap:4px;min-width:0}
.top nav a:not(.brand){display:flex;align-items:center;justify-content:center;min-height:40px;padding:8px 14px;font-weight:500;white-space:nowrap}
.top nav a[aria-current]{background:var(--pillBg);color:var(--text);font-weight:600}
.brand{display:flex;align-items:center;gap:9px;font-size:16px;letter-spacing:-.02em;font-weight:600;white-space:nowrap;color:var(--text);text-decoration:none}
.grow{flex:1}
.notice,[data-auth] [role=status]:not(:empty){padding:12px 16px;background:var(--tint);color:var(--accentText);border-radius:10px;font-size:14px;margin:0 0 20px}
.flow main{width:min(620px,100% - 48px);margin:0 auto;padding:clamp(36px,8vh,88px) 0 96px}
.flow h1{margin-bottom:12px}
.flow h2{margin-top:44px;padding-top:28px;border-top:1px solid var(--border)}
.flow p{margin:8px 0}
.flow label,.flow form,.flow a[download]{margin:16px 0}
.flow canvas{max-width:100%;height:auto;border-radius:10px}
.flow summary{cursor:pointer;font-weight:500}
.flow code{overflow-wrap:anywhere}
.flow form button+button{margin-left:8px}
.flow .compact{width:min(380px,100% - 48px);padding-top:clamp(40px,14vh,150px)}
@media(max-width:1120px){
.top:has(nav){flex-wrap:wrap;height:auto;padding-block:12px 10px;row-gap:8px}
.top nav{order:1;flex-basis:100%;gap:4px}
.top nav a:not(.brand){min-height:44px;padding:10px 14px}
}
@media(max-width:900px){:root{--content-x:24px}}
@media(max-width:620px){
.top nav{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:3px}
.top nav a:not(.brand){padding:10px 7px;font-size:clamp(12px,3.6vw,14px)}
}
@media(max-width:620px){
:root{--content-x:16px}
.top{height:60px}
.square{width:44px;height:44px;min-height:44px}
input:not([type=checkbox],[type=radio]),select,textarea{font-size:16px}
}
@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
`;

// Screenshot tools run inside an opaque sandbox. Keep them offline and never
// expose a network font endpoint to the app through the inherited policy.
export function offlineCSS(fonts = {}) {
    return brandCSS.replace(/@font-face\{[^}]+\}/g, (rule) => {
        const name = rule.match(/\/ui\/([^"]+)/)?.[1];
        if (!fonts[name] || name.includes('-ext-') || name.includes('-700-')) return '';
        const data = btoa(String.fromCharCode(...new Uint8Array(fonts[name])));
        return rule.replace('/ui/' + name, 'data:font/woff2;base64,' + data);
    });
}

export function designAsset(name, fonts = {}, favicon) {
    const headers = { ...SECURITY_HEADERS, 'cache-control': 'public, max-age=300, must-revalidate' };
    if (name === 'favicon.svg' && favicon) return new Response(favicon, { headers: { ...headers, 'content-type': 'image/svg+xml' } });
    if (name === 'brand.css') return new Response(brandCSS, { headers: { ...headers, 'content-type': 'text/css; charset=utf-8' } });
    if (name === 'theme.js') return new Response(themeScript, { headers: { ...headers, 'content-type': 'text/javascript; charset=utf-8' } });
    if (Object.hasOwn(fonts, name)) return new Response(fonts[name], {
        headers: { ...headers, 'content-type': 'font/woff2', 'cache-control': 'public, max-age=86400' },
    });
    return jsonResponse(404, { error: 'Not found.' });
}
