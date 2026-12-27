// Shared by the plain JS and React scenes. All distances are in metres.
export const sky = '#10191e';
export const prompt = 'Select a bar to send a ripple';
const colors = ['#5dddcf', '#8ee2c3', '#c8e7af', '#ffe6a3', '#ffbf79', '#ff8a63', '#f6665f'];
export const bars = Array.from({ length: 35 }, (_, i) => ({
    id: 'bar-' + i,
    color: colors[Math.floor(i / 5)],
    size: [0.087, 0.96, 0.14],
    position: [(i - 17) * 0.108, 1.6, -3],
}));

export function ripple(Wave, reducedMotion) {
    let source = 0.5;
    let started;
    let previous = null;
    let time = 0;
    let drift = !reducedMotion;

    return {
        pluck(index) {
            source = (index + 1) / (bars.length + 1);
            started = null;
        },
        setDrift(enabled) {
            drift = enabled;
        },
        frame(ms, scene, aspect = Infinity) {
            if (started === null) started = ms;
            if (drift && previous !== null) time += (ms - previous) / 1000;
            previous = ms;
            // Move the preview back on tall screens. The headset uses the same world scale for both eyes.
            const distance = aspect > 0 ? Math.max(3, 3.75 / aspect) : 3;
            for (const [index, bar] of bars.entries()) {
                const node = scene.get(bar.id);
                const x = (index + 1) / (bars.length + 1);
                const height = Wave.height(x, time, source, started === undefined ? -1 : (ms - started) / 1000);
                node.position = [bar.position[0], 1.6 + height, -distance + 0.2 * Math.cos(x * 6)];
                node.rotation = [height * 1.1, -0.35, 0];
            }
        },
    };
}
