import { Box, Scene, Sky, Text } from '@crossbind/extension-xr';

// Some runtimes expose hand tracking without passthrough. Probe serially because
// the OpenXR runtime can restrict the app to a single live instance.
export async function supportedMode(supports) {
    for (const [handTracking, passthrough] of [[true, true], [true, false], [false, true]]) {
        const options = { backend: 'native', handTracking, passthrough };
        if (await supports(options)) return options;
    }
    return { backend: 'native' };
}

export function lights(exit, mode) {
    const scene = new Scene();
    const label = new Text({ id: 'label', position: [0, 1.98, -2], text: 'Light the three cubes' });
    const lit = new Set();
    scene.add(new Sky({ color: '#102233' }), label);
    if (mode) {
        const hands = mode.handTracking ? 'ON' : 'OFF';
        const background = mode.passthrough ? 'ON' : 'OFF';
        scene.add(new Text({
            id: 'mode', position: [0, 2.15, -2], size: 0.064,
            text: `HANDS ${hands}   PASSTHROUGH ${background}`,
        }));
    }

    for (const [index, x] of [-0.65, 0, 0.65].entries()) {
        const cube = new Box({
            id: 'light-' + index, position: [x, 1.5, -2], size: 0.34,
            rotation: [0.18, 0.42, 0], color: '#6285a1',
            onSelect() {
                if (!lit.delete(cube)) lit.add(cube);
                cube.color = lit.has(cube) ? '#99f1d4' : '#6285a1';
                label.text = lit.size === 3 ? 'All lights on!' : lit.size + ' of 3 lights on';
            },
        });
        scene.add(cube);
    }

    // Either the text or the larger surface behind it can receive a controller ray.
    scene.add(
        new Box({ id: 'exit', position: [0, 1, -2], size: [0.5, 0.22, 0.04], color: '#264158', onSelect: exit }),
        new Text({ id: 'exit-label', position: [0, 1, -1.97], text: 'EXIT', size: 0.09, onSelect: exit }),
    );
    return scene;
}
