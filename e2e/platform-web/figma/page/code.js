/* global figma, __html__ */
figma.showUI(__html__, { themeColors: true, height: 112 });
/** @type {Set<number>} */
const pending = new Set();
let next = 0;
let closed = false;

function stop() {
    closed = true;
    pending.clear();
}

figma.on('close', stop);
/** @param {unknown} message */
figma.ui.onmessage = message => {
    if (closed || !message || typeof message !== 'object' || !('type' in message)) return;
    if (message.type === 'close') {
        stop();
        figma.closePlugin();
    } else if (message.type === 'count') {
        const shapes = figma.currentPage.selection;
        const a = shapes.filter(node => node.type === 'RECTANGLE').length;
        const b = shapes.filter(node => node.type === 'ELLIPSE').length;
        const id = ++next;
        pending.add(id);
        figma.ui.postMessage({ type: 'add', id, a, b });
    } else if ('id' in message && typeof message.id === 'number' && pending.has(message.id)) {
        if (message.type === 'result' && 'value' in message && typeof message.value === 'number' &&
            Number.isInteger(message.value) && message.value >= 0 && message.value <= 0x7fffffff) {
            figma.notify('Selected rectangles and ellipses: ' + message.value);
        } else if (message.type === 'error' && 'error' in message && typeof message.error === 'string') {
            figma.notify(message.error, { error: true });
        } else return;
        pending.delete(message.id);
    }
};
