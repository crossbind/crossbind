import { strands } from '../../../landing/src/brand.js';

// The same crossed strands as the wordmark, printed on the top of an exploded stack.
// The background and the grid take their colours from the page theme.
const layer = (height, depth, edge, face) => `<g transform="translate(260 ${height})">
    <g transform="matrix(1 -.25 .44 .76 0 0)">
        <use href="#slab" transform="translate(${-depth * .44 / .87} ${depth / .87})" fill="url(#${edge})"/>
        <path d="M-105 -70V70 Q-105 105 -70 105H70Q105 105 105 70V-70Z" fill="url(#${edge})"/>
        <use href="#slab" fill="url(#${face})" stroke="#fff" stroke-opacity=".64" stroke-width="1.4"/>
    </g>
</g>`;

const node = (x, y) => `<g transform="translate(${x} ${y})">
<circle r="8" fill="var(--art-ground)" stroke="currentColor" stroke-opacity=".32"/>
<circle r="3" fill="currentColor"/>
</g>`;

export const signInArt = `<svg class="cloud-art" aria-hidden="true" focusable="false" viewBox="0 0 520 548" fill="none" xmlns="http://www.w3.org/2000/svg">
<defs>
<pattern id="mesh" width="36" height="36" patternUnits="userSpaceOnUse" patternTransform="matrix(1 -.25 .44 .76 260 274)">
    <path d="M0 36V0H36" stroke="currentColor" stroke-opacity=".14"/>
    <circle r="1.7" fill="currentColor" opacity=".35"/>
</pattern>
<linearGradient id="sky" x2="1" y2=".7">
    <stop stop-color="var(--art-ground)"/><stop offset="1" stop-color="var(--art-end)"/>
</linearGradient>
<radialGradient id="haze">
    <stop stop-color="#40dfae" stop-opacity=".36"/><stop offset="1" stop-color="#40dfae" stop-opacity="0"/>
</radialGradient>
<linearGradient id="mint" x2=".9" y2="1">
    <stop stop-color="#d2ffd8"/><stop offset=".6" stop-color="#6ff2b2"/><stop offset="1" stop-color="#27d9b1"/>
</linearGradient>
<linearGradient id="mintEdge">
    <stop stop-color="#0a987c"/><stop offset=".16" stop-color="#49e6a3"/><stop offset=".25" stop-color="#0abb87"/><stop offset=".86" stop-color="#007c6c"/><stop offset="1" stop-color="#0fb78b"/>
</linearGradient>
<linearGradient id="blue" x2=".85" y2=".85">
    <stop stop-color="#b3beff"/><stop offset=".5" stop-color="#83baff"/><stop offset="1" stop-color="#9070fa"/>
</linearGradient>
<linearGradient id="blueEdge">
    <stop stop-color="#5d56cf"/><stop offset=".18" stop-color="#7db5fb"/><stop offset=".28" stop-color="#5181dd"/><stop offset=".9" stop-color="#5746c2"/><stop offset="1" stop-color="#856de8"/>
</linearGradient>
<linearGradient id="ceramic" x2=".86" y2="1">
    <stop stop-color="#ffffff"/><stop offset=".52" stop-color="#f7fcff"/><stop offset="1" stop-color="#e2ebfc"/>
</linearGradient>
<linearGradient id="rim">
    <stop stop-color="#93b6cf"/><stop offset=".2" stop-color="#ebf9ff"/><stop offset=".3" stop-color="#b5cfe2"/><stop offset=".84" stop-color="#9faed4"/><stop offset="1" stop-color="#e1eeff"/>
</linearGradient>
<linearGradient id="under" x1="4" y1="20" x2="20" y2="4" gradientUnits="userSpaceOnUse">
    <stop stop-color="#467df2"/><stop offset="1" stop-color="#8354e8"/>
</linearGradient>
<linearGradient id="over" x2="1" y2="1">
    <stop stop-color="#00ad76"/><stop offset="1" stop-color="#046753"/>
</linearGradient>
<filter id="shade" x="-60%" y="-80%" width="220%" height="300%"><feGaussianBlur stdDeviation="18"/></filter>
<rect id="slab" x="-105" y="-105" width="210" height="210" rx="36"/>
</defs>
<path fill="url(#sky)" d="M0 0h520v548H0z"/>
<ellipse cx="193" cy="330" rx="330" ry="280" fill="url(#haze)"/>
<path fill="url(#mesh)" d="M0 0h520v548H0z"/>
<g stroke="currentColor" stroke-opacity=".47" stroke-linejoin="round" stroke-width="1.4">
    <path d="M-20 344L310 261L580 193M-20 506L158 462L113 385L357 324L411 418L540 386"/>
    <path d="M55 -22L137 120L84 133M260 -26L376 174L553 130M-12 193L101 165L199 334L143 348L285 593"/>
    <path d="M497 60L429 77L476 158L408 175L449 246M35 57L71 119L6 135M346 561L305 491L461 452"/>
</g>
${[[84, 133], [101, 165], [113, 385], [158, 462], [411, 418], [429, 77], [449, 246], [461, 452]].map(([x, y]) => node(x, y)).join('')}
<g fill="#061e3f" filter="url(#shade)"><use href="#slab" transform="matrix(1 -.25 .44 .76 258 397)" opacity=".33"/></g>
${layer(339, 18, 'blueEdge', 'blue')}
<use href="#slab" transform="matrix(.94 -.235 .414 .715 258 330)" fill="#24317c" opacity=".58" filter="url(#shade)"/>
${layer(265, 18, 'mintEdge', 'mint')}
<use href="#slab" transform="matrix(.94 -.235 .414 .715 258 255)" fill="#14485e" opacity=".42" filter="url(#shade)"/>
${layer(191, 22, 'rim', 'ceramic')}
<g transform="matrix(1 -.25 .44 .76 260 191) scale(5.6) translate(-12 -12)" stroke-width="3.8" stroke-linecap="round">
    <path d="${strands.under}" stroke="url(#under)"/><path d="${strands.over}" stroke="url(#over)"/>
</g>
</svg>`;
