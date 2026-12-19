import rowOf from './rows.js';

const PAGE = 12;
const AHEAD = 8;

// Pages run from newest to oldest, but messages within each page read top to bottom.
// Keep measured placeholders on both sides of the window, including during reverse flings.
export default function transcript(scroller, chat) {
    let start = chat.length;
    let end = chat.length;
    let frame;
    const html = (from, to) => Array.from({ length: to - from }, (_, i) => rowOf(chat, from + i)).join('');
    const atBottom = () => scroller.scrollTop > -1;
    const render = (page) => {
        page.innerHTML = html(Number(page.dataset.start), Number(page.dataset.end));
        page.style.height = '';
        page.classList.add('active');
    };
    const observer = new IntersectionObserver((entries) => {
        const hidden = [];
        for (const { target, isIntersecting } of entries) {
            if (target.parentNode !== scroller) continue;
            if (!isIntersecting && target.childElementCount) hidden.push([target, target.getBoundingClientRect().height]);
        }
        for (const [target, height] of hidden) {
            target.style.height = height + 'px';
            target.classList.remove('active');
            target.replaceChildren();
        }
        for (const { target, isIntersecting } of entries) {
            if (isIntersecting && target.parentNode === scroller && !target.childElementCount) render(target);
        }
    }, { root: scroller, rootMargin: '2500px 0px' });
    function pageOf(from, to) {
        const page = document.createElement('div');
        page.className = 'page';
        page.dataset.start = from;
        page.dataset.end = to;
        render(page);
        observer.observe(page);
        return page;
    }
    function older(count) {
        const batch = document.createDocumentFragment();
        for (let i = 0; i < count && start > 0; i += 1) {
            const from = Math.max(0, start - PAGE);
            batch.append(pageOf(from, start));
            start = from;
        }
        scroller.append(batch);
    }
    function newest() {
        if (end === chat.length) return;
        // Recompute the tail of the previous bubble when its author sends another.
        const page = scroller.firstElementChild;
        const from = Number(page.dataset.start);
        const previous = end;
        end = Math.min(chat.length, from + PAGE);
        page.dataset.end = end;
        if (!page.childElementCount) render(page);
        else {
            page.lastElementChild.remove();
            if (page.lastElementChild?.className === 'day') page.lastElementChild.remove();
            page.insertAdjacentHTML('beforeend', html(previous - 1, end));
        }
        while (end < chat.length) {
            const to = Math.min(end + PAGE, chat.length);
            scroller.prepend(pageOf(end, to));
            end = to;
        }
    }
    function schedule() {
        frame ||= requestAnimationFrame(() => {
            frame = 0;
            const height = scroller.clientHeight;
            if (!height) return;
            const gap = scroller.scrollHeight + scroller.scrollTop - height;
            if (atBottom()) newest();
            if (start && gap < height * AHEAD) {
                older(3);
                schedule();
            }
        });
    }
    older(2);
    schedule();
    scroller.addEventListener('scroll', schedule, { passive: true });
    new ResizeObserver(schedule).observe(scroller);
    return {
        arrived() { if (atBottom() && scroller.clientHeight) newest(); },
        sent() {
            scroller.scrollTop = 0;
            newest();
        },
    };
}
