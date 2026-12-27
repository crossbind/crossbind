// The packager and preview must render identical bytes. Never pass these files
// through Vite, a shell, a template compiler or a native build hook.
export const names = ['index.html', 'style.css', 'main.js'];
export const offlinePolicy = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; media-src data:; form-action 'none'; base-uri 'none'";
// Without allow-forms Chromium never tells an app of its own form's submit; the policy's form-action still sends none.
export const appSandbox = 'allow-scripts allow-forms';

// The sandbox receives a snapshot, never a reference to the outer storage.
// A capture always starts empty. Only live previews need a slot for saved state.
const store = (empty) => `(function(){
    const entries=new Map(JSON.parse(decodeURIComponent("${empty ? '%5B%5D' : '__CB_SEED__'}")));
    window.cbStore=Object.freeze({
        get(key){return entries.has(key)?JSON.parse(entries.get(key)):null},
        set(key,value){
            if(typeof key!=='string'||!key||key.length>128)throw Error('Invalid storage key');
            const next=new Map(entries);
            if(value===undefined)next.delete(key);else next.set(key,JSON.stringify(value));
            const serialized=JSON.stringify([...next]);
            if(new TextEncoder().encode(serialized).length>32768)throw Error('Storage limit reached');
            entries.clear();for(const [k,v] of next)entries.set(k,v);
            parent.postMessage({state:serialized},'*');
        }
    });
})();`;

export function appSource(files, capture = '') {
    return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${offlinePolicy}"><script>${store(Boolean(capture))}</script><style>${files['style.css']}</style></head>
<body>${files['index.html']}<script>${files['main.js']}</script>${capture}</body></html>`;
}

export function escapedPage(files, capture) {
    return appSource(files, capture).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
}

// A packaged app and one opened in crossbind Lab keep their state between runs. A shared browser preview does not.
export function isolatedDocument(files, icon, keepsState = Boolean(icon)) {
    const html = escapedPage(files);
    const splash = icon ? `<div id="splash"><img width="104" height="104" alt="" src="${icon}"></div>` : '';
    return `<!doctype html><html><meta name="viewport" content="width=device-width,initial-scale=1"><meta charset="utf-8">
<title>App preview</title><style>body{margin:0}iframe{display:block;width:100%;height:100dvh;border:0}#splash{position:fixed;inset:0;display:grid;place-items:center;background:white}</style>
<iframe title="App" sandbox="${appSandbox}" referrerpolicy="no-referrer" data-page="${html}"></iframe>${splash}
<script>
const frame=document.querySelector('iframe'),slot='crossbind.state.v1';
let state='[]';
${keepsState ? `try{state=localStorage.getItem(slot)||'[]'}catch{}
addEventListener('message',e=>{
    if(e.source!==frame.contentWindow||e.origin!=='null'||typeof e.data?.state!=='string'||new TextEncoder().encode(e.data.state).length>32768)return;
    try{
        const rows=JSON.parse(e.data.state);
        if(Array.isArray(rows)&&rows.every(row=>Array.isArray(row)&&row.length===2&&row.every(v=>typeof v==='string'))){
            for(const [,value] of rows)JSON.parse(value);
            localStorage.setItem(slot,e.data.state);
        }
    }catch{}
});
frame.onload=()=>setTimeout(()=>document.getElementById('splash')?.remove(),350);
setTimeout(()=>document.getElementById('splash')?.remove(),2000);` : ''}
frame.srcdoc=frame.dataset.page.replace('__CB_SEED__',()=>encodeURIComponent(state));
</script></html>`;
}
