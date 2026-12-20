// The sign-in form is first in reading order. At narrow widths the artwork gives way to the controls.
export const signInCSS = `
.sign-layout{width:min(1056px,100% - 96px);margin:auto;display:grid;grid-template-columns:minmax(320px,396px) minmax(0,1fr);gap:clamp(60px,8vw,132px);align-items:center;min-height:calc(100svh - 75px);padding-block:clamp(28px,5svh,48px) clamp(36px,7svh,72px)}
.flow .sign-layout main.compact{margin:0;padding:0;width:100%}
.sign-layout h1{font-size:clamp(32px,3vw,40px);margin-bottom:16px}
.cloud-art{display:block;width:100%;border-radius:32px;--art-ground:#e9faf4;--art-end:#edf0ff;color:#387a87}
[data-theme=dark] .cloud-art{--art-ground:#102d2c;--art-end:#252740;color:#a8e0e9}
.sign-layout .question{background:none;border:0;margin:26px 0 0;padding:0}
.sign-layout .question button{width:100%}
.sign-layout .question [action="/account/new"] button{background:var(--buttonBg);color:var(--buttonText)}
.sign-layout .question [action="/account/cancel-pending"] button{background:none;border-color:transparent;color:var(--textDim)}
.sign-layout .question [action="/account/cancel-pending"] button:hover{color:var(--text);text-decoration:underline}
.sign-layout .question .providers{margin:14px 0 10px}
.sign-options{display:grid;gap:16px;margin-top:26px}
.sign-options [data-auth]{gap:12px}
.sign-options [data-auth]:not(:has(form,[data-key]:not([hidden]))){display:none}
.sign-options [data-auth]:not(:has(form,[data-key]:not([hidden]))) + .sign-divider{display:none}
.sign-options form[data-op]{gap:12px}
.sign-options input,.sign-options button:not(.quiet,.signin){min-height:48px;font-size:15px}
.sign-options [data-key=authenticate]{position:relative;padding-inline:40px}
.sign-options [data-key=authenticate] svg{position:absolute;left:13px}
.sign-options [data-key]{background:var(--panel);border-color:var(--borderStrong);width:100%}
.sign-options [data-key]:hover{background:var(--band);border-color:var(--textMuted)}
.sign-options [data-verifying] input[readonly]{background:var(--band);color:var(--textDim)}
.sign-options input[name=code]{font:500 19px var(--mono);letter-spacing:.22em}
.sign-options [data-change]{margin:0;min-height:32px}
.sign-options [aria-busy=true] button{cursor:wait}
.sign-options [role=status]:not(:empty){margin:0}
[data-auth] [role=status].failed:not(:empty){background:color-mix(in srgb,var(--warn) 8%,var(--bg));color:var(--warn)}
.sign-divider{display:flex;align-items:center;gap:14px;color:var(--textMuted);font-size:13px}
.sign-divider::before,.sign-divider::after{content:'';flex:1;height:1px;background:var(--borderStrong)}
.sign-options:has([data-verifying]) :is(.sign-divider,.providers,[data-key]){display:none}
@media(max-width:900px){
.sign-layout{display:block;width:min(396px,100% - 40px);min-height:0;padding:clamp(36px,10svh,96px) 0 40px}
.cloud-art{display:none}
}
@media(max-width:620px){
.sign-layout{padding-top:clamp(26px,7svh,60px)}
.sign-options{gap:16px;margin-top:24px}
.sign-options input:not([type=checkbox],[type=radio]){font-size:16px}
.sign-options input[name=code]{font-size:19px}
}
`;
