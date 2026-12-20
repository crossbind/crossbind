import { offlinePolicy } from '../../signing-kit/shared/app-source.js';
import { SECURITY_HEADERS } from './http.js';
import { siteFor } from './origins.js';

// Where an app runs inside the panel: a page of the snapshot host, which holds no account, with an opaque origin and no
// network, that takes an app's document from the panel and runs it in a frame of its own. What the app stores it keeps
// here, for as long as this page is open, and hands to the app's next version.
export const FRAME_PATH = '/app-frame';

export function frameUrl({ settings, request }) {
    if (!settings.snapshotsEnabled || !settings.snapshotsHost) return null;
    const url = new URL(FRAME_PATH, request.url);
    url.hostname = settings.snapshotsHost;
    return url.href;
}

// The panel's origin beside this host; a local run's is localhost, on the same port.
function panelOrigin(request) {
    const url = new URL(request.url);
    const site = siteFor('snapshots', url.origin);
    if (site) return site.cloud;
    url.hostname = 'localhost';
    return url.origin;
}

const page = (panel) => `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>App preview</title><style>body{margin:0}iframe{display:block;width:100%;height:100vh;border:0;background:#fff}</style>
<iframe title="App" sandbox="allow-scripts" referrerpolicy="no-referrer"></iframe>
<script>
const frame=document.querySelector('iframe');
let state='[]';
// Before the app's own scripts, so that a mistake in them is told as well, and an app that never answers is known by it.
const watch='<script>addEventListener("load",()=>parent.postMessage({ran:true},"*"));addEventListener("error",e=>parent.postMessage({problem:String(e.message),line:e.lineno},"*"));addEventListener("unhandledrejection",e=>parent.postMessage({problem:String(e.reason)},"*"))<\\/script>';
addEventListener('message',e=>{
    if(e.source===frame.contentWindow){
        if(typeof e.data?.state==='string')state=e.data.state;
        if(e.data?.ran)parent.postMessage({ran:true},'${panel}');
        if(typeof e.data?.problem==='string')parent.postMessage({problem:e.data.problem.slice(0,300),line:Number(e.data.line)||0},'${panel}');
        return;
    }
    if(e.source!==parent||e.origin!=='${panel}'||typeof e.data?.page!=='string')return;
    if(e.data.fresh)state='[]';
    frame.srcdoc=e.data.page.replace('<head>',()=>'<head>'+watch).replace('__CB_SEED__',()=>encodeURIComponent(state));
});
parent.postMessage({ready:true},'${panel}');
</script></html>`;

export function appFrame({ request }) {
    const panel = panelOrigin(request);
    return new Response(page(panel), { headers: {
        ...SECURITY_HEADERS, 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300', 'x-robots-tag': 'noindex, nofollow',
        'content-security-policy': `${offlinePolicy}; frame-src 'self'; frame-ancestors ${panel}; sandbox allow-scripts`,
        // A process of its own where the browser grants one, so that an app's endless loop leaves the panel answering.
        'origin-agent-cluster': '?1',
        'permissions-policy': 'camera=(), microphone=(), geolocation=(), payment=()',
    } });
}
