import { Box, Scene, Sky, Text, XR } from '@crossbind/extension-xr';
import { panelFromCanvas } from '@crossbind/extension-xr/layers';
import { i18n, t } from './i18n/index.js';

// Native Text has a small ASCII alphabet. Draw the localized labels once with the
// system font. The boxes under the labels take input on both render paths.
function label(id, text, position, size) {
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(size[0] * 800);
    canvas.height = Math.round(size[1] * 800);
    const context = canvas.getContext('2d');
    context.direction = i18n.lang === 'ar' ? 'rtl' : 'ltr';
    context.fillStyle = '#ffffff';
    context.font = '600 42px sans-serif';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(text, canvas.width / 2, canvas.height / 2, canvas.width - 12);
    return panelFromCanvas(canvas, { id, position, size });
}

const off = '#45566d', on = '#7afa96';
function lightGrid(leave) {
    const scene = new Scene().add(new Sky({ color: '#101822' }));
    const count = new Text({ id: 'count', text: '0 / 9', size: 0.07, position: [0, 1.91, -1.85] });
    scene.add(count, new Box({ id: 'frame', position: [0, 1.43, -1.97], size: [0.87, 0.87, 0.04], color: '#253142' }));
    const cubes = [];
    function select(index) {
        let lit = 0;
        for (const [i, cube] of cubes.entries()) {
            if (index === null || i % 3 === index % 3 || Math.floor(i / 3) === Math.floor(index / 3)) {
                cube.color = index === null ? off : on;
                const [x, y] = cube.position;
                cube.position = [x, y, index === null ? -1.9 : -1.86];
            }
            if (cube.color === on) lit++;
        }
        count.text = lit + ' / 9';
        count.color = lit === 9 ? on : '#ffffff';
    }
    for (let i = 0; i < 9; ++i) {
        const position = [(i % 3 - 1) * 0.27, 1.43 + (1 - Math.floor(i / 3)) * 0.27, -1.9];
        cubes.push(new Box({ id: 'light-' + i, position, size: [0.237, 0.237, 0.10], color: off, onSelect: () => select(i) }));
    }
    scene.add(...cubes,
        new Box({ id: 'reset', position: [-0.28, 0.85, -1.9], size: [0.42, 0.16, 0.05], color: '#344963', onSelect: () => select(null) }),
        new Box({ id: 'exit', position: [0.25, 0.85, -1.9], size: [0.57, 0.16, 0.05], color: '#166534', onSelect: leave }));
    const layers = [
        label('hint', t('Select a cube to light up its row and column.'), [0, 2.04, -1.87], [1.76, 0.11]),
        label('reset-label', t('Reset'), [-0.28, 0.85, -1.87], [0.39, 0.13]),
        label('exit-label', t('Back to window'), [0.25, 0.85, -1.87], [0.54, 0.13]),
    ];
    return { scene, layers };
}

// Only the explicit button press reaches here. A tab switch can race the capability
// check or the Android activity startup. End a late session without showing the grid.
export async function play(signal, started) {
    if (signal.aborted) return;
    const handTracking = await XR.isSupported({ backend: 'native', handTracking: true });
    if (signal.aborted) return;
    let session, failure, closing = false;
    const leave = () => {
        if (closing || session.ended) return;
        closing = true;
        session.end().catch(error => {
            // Keep both exit buttons available if the host refused to end the session.
            closing = false;
            failure = error;
        });
    };
    const { scene, layers } = lightGrid(leave);
    session = await XR.start({ backend: 'native', handTracking, layers });
    if (signal.aborted) return session.end();
    await new Promise((resolve, reject) => {
        session.onEnd(() => {
            signal.removeEventListener('abort', leave);
            if (failure) reject(failure);
            else resolve();
        });
        const failed = error => { failure = error; leave(); };
        session.onError(failed);
        signal.addEventListener('abort', leave, { once: true });
        try {
            started(leave);
            session.render(scene);
        } catch (error) {
            failed(error);
        }
    });
}
