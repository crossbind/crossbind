import { offlineCSS, header, themeScript } from './design.js';
import { escapedPage } from './app-source.js';

// Runs in the opaque preview frame. No model-authored HTML crosses into
// the dashboard, signing page or screenshot controls.
const capture = `<script>
addEventListener('message', async e=>{
    if(e.source!==parent||e.data!=='capture')return;
    try{
        const copy=document.documentElement.cloneNode(true);
        // Preserve the phone viewport, including CSS viewport units and
        // media queries. Scale at draw time on the 1080 x 1920 canvas.
        copy.querySelectorAll('script,meta,iframe,object,embed').forEach(n=>n.remove());
        const canvases=document.querySelectorAll('canvas');
        copy.querySelectorAll('canvas').forEach((c,i)=>{
            const img=document.createElement('img');img.src=canvases[i].toDataURL();img.style.cssText=c.style.cssText;
            img.width=canvases[i].clientWidth;img.height=canvases[i].clientHeight;c.replaceWith(img);
        });
        const xml=new XMLSerializer().serializeToString(copy);
        const svg='<svg xmlns="http://www.w3.org/2000/svg" width="360" height="640" viewBox="0 0 360 640"><foreignObject width="360" height="640">'+xml+'</foreignObject></svg>';
        const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);await img.decode();
        const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1920;
        const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,1080,1920);ctx.drawImage(img,0,0,1080,1920);
        const pixels=ctx.getImageData(0,0,1080,1920).data;
        let changed=false;
        for(let i=4;i<pixels.length&&!changed;i+=4)changed=pixels[i]!==pixels[0]||pixels[i+1]!==pixels[1]||pixels[i+2]!==pixels[2];
        if(!changed)throw Error('Empty screenshot');
        parent.postMessage({shot:canvas.toDataURL('image/jpeg',.95)},'*');
    }catch{parent.postMessage({failed:true},'*')}
});
</script>`;

export function screenshotPage(files, fonts) {
    return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Screen studio · crossbind Cloud</title>
<style>${offlineCSS(fonts)}
main{width:min(900px,100% - 40px);margin:5vh auto;display:grid;grid-template-rows:auto 1fr;grid-template-columns:minmax(0,1fr) minmax(0,360px);gap:20px 6vw}
#stage{width:100%;max-width:360px;overflow:hidden;border-radius:14px;box-shadow:0 0 0 1px var(--borderStrong);grid-column:2;grid-row:1/3}
iframe{display:block;border:0;background:white;transform-origin:top left}
section img{width:54px;border-radius:5px}
section a[download]{display:flex;justify-content:flex-start;gap:18px;margin-bottom:12px;background:var(--panelAlt);border-color:var(--border);color:var(--text)}
section{align-self:start}
@media(max-width:760px){main{max-width:360px;display:flex;flex-direction:column}}
</style><script>${themeScript}</script><body>${header(null)}
<main><div><h1>Store screenshots</h1><p>Interact with this sample, then capture each view. Check every image before uploading. Avoid personal data.</p>
<button id="capture" class="primary">Capture screen</button><p role="status"></p></div><div id="stage"><iframe title="App" width="360" height="640" sandbox="allow-scripts" referrerpolicy="no-referrer" srcdoc="${escapedPage(files, capture).replace('__CB_SEED__','%5B%5D')}"></iframe></div>
<section></section></main>
<script>
const frame=document.querySelector('iframe'),statusLine=document.querySelector('[role=status]'),list=document.querySelector('section');
function fit(){const scale=Math.min(1,frame.parentNode.clientWidth/360);frame.style.transform='scale('+scale+')';frame.parentNode.style.height=640*scale+'px'}
fit();addEventListener('resize',fit);
let pending=false,timer;
function finish(){clearTimeout(timer);pending=false;statusLine.textContent='Could not render this view. Try again.'}
function snap(){
    if(pending||list.children.length>=8)return;
    pending=true;statusLine.textContent='Capturing…';timer=setTimeout(finish,6000);
    frame.contentWindow.postMessage('capture','*');
}
addEventListener('message',e=>{
    if(!pending||e.source!==frame.contentWindow||e.origin!=='null')return;
    if(e.data?.failed)return finish();
    const shot=e.data?.shot;
    if(typeof shot!=='string'||shot.length>6000000||!shot.startsWith('data:image/jpeg;base64,'))return;
    finish();
    const a=document.createElement('a'),img=new Image();img.src=shot;
    a.download='phone-'+(list.children.length+1)+'.jpg';a.href=shot;
    a.append(img,'Save '+a.download);list.prepend(a);
    statusLine.textContent=list.children.length+' / 8 · 1080 × 1920';
});
document.querySelector('#capture').onclick=snap;
addEventListener('load',()=>setTimeout(snap,400));
</script></body></html>`;
}
