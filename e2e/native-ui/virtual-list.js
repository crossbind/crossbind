// Fixed-height control for comparison with the native list. All reads precede the
// writes. Keep one viewport on each side, two during a fast scroll or reversal.
export function virtualList(view, count, height, bind, { backgroundCheck = false } = {}) {
    const root = view === document.scrollingElement;
    const scroller = root ? document : view;
    const content = document.createElement('div');
    content.style.cssText = `position:relative;height:${count * height}px;padding:0`;
    (root ? document.body : view).append(content);
    let frame, settle, previousTime, previousTop, fast = false;
    function paint(now) {
        frame = 0;
        const visible = Math.ceil(view.clientHeight / height);
        const top = Math.max(0, Math.min(view.scrollTop, count * height - view.clientHeight));
        const elapsed = now - previousTime;
        const distance = top - previousTop;
        // Expand both edges when one viewport could be consumed in
        // four 60 Hz frames. Hold it briefly to avoid churn at the threshold.
        if (elapsed > 0 && elapsed <= 64 && Math.abs(distance) * 64 > visible * height * elapsed) {
            fast = true;
            clearTimeout(settle);
            settle = setTimeout(() => { fast = false; schedule(); }, 120);
        }
        previousTime = now;
        previousTop = top;
        const first = Math.max(0, Math.floor(top / height) - visible * (fast ? 2 : 1));
        const rows = Math.min(count - first, visible * (fast ? 5 : 3) + 1);
        // Preserve the nodes for overlapping records. Only the entering edge
        // needs a new binding, especially when it owns an image request.
        const delta = first - Number(content.firstChild?.dataset.index ?? first);
        if (delta > 0 && delta < content.childElementCount) {
            for (let i = 0; i < delta; i++) content.append(content.firstChild);
        } else if (delta < 0 && -delta < rows) {
            while (content.childElementCount < rows) content.append(document.createElement('div'));
            for (let i = 0; i < -delta; i++) content.prepend(content.lastChild);
        }
        while (content.childElementCount > rows) content.lastChild.remove();
        for (let i = 0; i < rows; i += 1) {
            const index = first + i;
            const child = content.children[i] ?? content.appendChild(document.createElement('div'));
            if (child.dataset.index === String(index)) continue;
            child.dataset.index = index;
            if (!child.style.position) child.style.cssText = `position:absolute;inset-inline:0;height:${height}px`;
            child.style.top = index * height + 'px';
            bind(child, index);
        }
    }
    const schedule = () => {
        if (backgroundCheck && document.hidden) paint(performance.now());
        else frame ||= requestAnimationFrame(paint);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(view);
    scroller.addEventListener('scroll', schedule, { passive: true });
    paint(performance.now());
    return () => {
        observer.disconnect();
        scroller.removeEventListener('scroll', schedule);
        cancelAnimationFrame(frame);
        clearTimeout(settle);
        if (root) content.remove();
        else view.remove();
    };
}
