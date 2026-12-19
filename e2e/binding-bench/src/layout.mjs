// A fixed visible workload around each block. Layout and the next page
// frame stay outside the binding timer. rAF is not a presentation fence.
export async function layoutBlock(round, kind) {
    const frame = () => new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
            cancelAnimationFrame(id);
            reject(Error('No layout frame'));
        }, 3000);
        const id = requestAnimationFrame(() => {
            clearTimeout(timer);
            if (document.hidden) reject(Error('Hidden layout block'));
            else resolve(performance.now());
        });
    });
    const list = document.createElement('div');
    list.style.cssText = 'position:fixed;inset:0;display:grid;grid-template-columns:repeat(4,1fr)';
    const start = await frame();
    try {
        for (let i = 0; i < 64; ++i) {
            const cell = document.createElement('span');
            cell.textContent = kind + ' ' + round + ' / ' + i;
            list.append(cell);
        }
        document.body.append(list);
        if (!list.lastChild.offsetHeight || !list.offsetWidth) throw Error('Missing layout');
        const laidOut = performance.now();
        return async () => {
            try {
                return { start, laidOut, next: await frame() };
            } finally {
                list.remove();
            }
        };
    } catch (error) {
        list.remove();
        throw error;
    }
}
