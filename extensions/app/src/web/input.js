export function gestures(back, pull, root) {
    let start;
    addEventListener('pointerdown', event => {
        if (!event.isPrimary || event.button !== 0) return;
        const path = event.composedPath();
        // Text selection, a dragged slider and scrolling back to the start
        // of a nested list must not turn into page navigation or refresh.
        start = path.some(node => node.matches?.('input, textarea, [contenteditable], [draggable=true]')) ? null : {
            x: event.clientX, y: event.clientY, pointer: event.pointerId,
            atTop: !scrollY && !path.some(node => node.scrollTop > 0),
        };
    }, true);
    addEventListener('pointercancel', () => { start = null; }, true);
    addEventListener('pointerup', event => {
        if (!start || !event.isPrimary || start.pointer !== event.pointerId) return;
        const dx = event.clientX - start.x;
        const dy = event.clientY - start.y;
        const rtl = root.dir === 'rtl';
        const edge = rtl ? innerWidth - start.x : start.x;
        if (edge < 30 && (rtl ? -dx : dx) > Math.max(55, Math.abs(dy))) back();
        else if (start.atTop && dy > Math.max(85, Math.abs(dx)) && !scrollY) pull();
        start = null;
    }, true);
}
