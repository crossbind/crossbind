import '/crossbind.js';
import * as sdk from '@crossbind/extension-mapbox/page';
import { action, el, report, start, value } from '../../ui/demo.js';

let map;
let origin;

function closeMap() {
    map?.remove();
    map = undefined;
    el('viewport').hidden = true;
    el('setup').hidden = false;
    el('state').textContent = 'Map closed';
}

action('create', async () => {
    const style = value('style');
    if (!style.startsWith('mapbox://styles/')) return report('Enter a Mapbox style URL.', true);
    const [lng, lat, zoom] = ['lng', 'lat', 'zoom'].map((id) => Number(value(id) || NaN));
    if (![lng, lat, zoom].every(Number.isFinite) || Math.abs(lng) > 180 || Math.abs(lat) > 85 || zoom < 0 || zoom > 22) {
        return report('Check coordinates and zoom (0–22).', true);
    }
    origin = { center: [lng, lat], zoom };
    el('viewport').hidden = false;
    try {
        map = await sdk.createMap({ accessToken: value('token'), container: el('map'), style, ...origin });
    } catch (error) {
        closeMap();
        throw error;
    }
    el('setup').hidden = true;
    el('state').textContent = 'Loading map…';
    report('Map created');
    map.on('load', () => {
        el('state').textContent = 'Explore the city';
        report('Map loaded');
    });
    map.on('error', () => {
        el('state').textContent = 'Map error';
        report('Check the public token, style and network.', true);
    });
}, 'Check your public pk. token and WebGL support.');

action('reset', () => {
    map.jumpTo({ ...origin, bearing: 0, pitch: 0 });
    report('View restored');
});

action('close', () => {
    closeMap();
    report('Map closed');
});

window.addEventListener('pagehide', closeMap);
start({ token: import.meta.env.VITE_MAPBOX_PUBLIC_TOKEN });
