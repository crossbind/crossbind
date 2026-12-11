import { useLayoutEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n/context.jsx';
import { fitRow } from './fitRow.js';

// What the switch at the side shows until it is measured: every item, clipped to its column.
const MEASURING = null;

// The ids the switch at the side shows (fitRow.js): measured once its fonts are in and while every item is drawn, then
// again as its column resizes. Under some widths the column folds it away (styles.css), so it waits for a width.
function useRowFit(ref, items, current, isActive) {
    const [shown, setShown] = useState(MEASURING);

    useLayoutEffect(() => {
        const nav = ref.current;
        if (!isActive || !nav) return undefined;
        let widths = null;
        let room = 0;
        let frame = 0;
        // Leaving items out changes the switch's own height, which, done in the observer's callback, the browser
        // reports as a loop: the next frame takes it, and only a new width fits it again.
        const fit = () => {
            if (!nav.clientWidth || nav.clientWidth === room) return;
            room = nav.clientWidth;
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                if (!widths) {
                    const links = [...nav.querySelectorAll('a')];
                    widths = items.map(({ id }, index) => ({ id, width: links[index].getBoundingClientRect().width }));
                }
                setShown(fitRow(widths, current, room, parseFloat(getComputedStyle(nav).columnGap) || 0));
            });
        };
        const observer = new ResizeObserver(fit);
        let isLive = true;
        document.fonts.ready.then(() => {
            if (isLive) observer.observe(nav);
        });
        return () => {
            isLive = false;
            cancelAnimationFrame(frame);
            observer.disconnect();
        };
    }, [isActive]);

    return shown;
}

// A switch between the docs' parts, each opening at its start: Guide, Reference and Tutorial (docs/books.js). A page
// draws it twice: at the top of its left column (`side`), and a row above the page (`row`), which shows where that
// column folds away (styles.css). At the side it is one row that leaves out what does not fit. With `onPick` a plain click picks an item to
// show its list there (`selected`) and leaves the page as it is; a click that opens a new tab still opens the part.
export default function SideSwitch({
    tokens, label, items, current, placement, selected = current, onPick,
}) {
    const { t, href } = useI18n();
    const ref = useRef(null);
    const isFitted = placement === 'side';
    const shown = useRowFit(ref, items, current, isFitted);
    const visible = shown === MEASURING ? items : items.filter((item) => shown.includes(item.id));
    const fit = shown === MEASURING ? 'measuring' : visible.length ? 'some' : 'none';

    return (
        <nav
            ref={ref}
            aria-label={label}
            aria-hidden={isFitted && fit === 'none' ? 'true' : undefined}
            className={`side-switch side-switch-${placement}${isFitted ? ' side-switch-inline' : ''}`}
            data-fit={isFitted ? fit : undefined}
        >
            {(isFitted ? visible : items).map((item) => {
                const isSelected = item.id === selected;
                const pick = (event) => {
                    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                    event.preventDefault();
                    onPick(item.id);
                };
                return (
                    <a
                        key={item.id}
                        href={href(item.href)}
                        aria-current={isSelected ? 'true' : undefined}
                        className="tap-target"
                        onClick={onPick ? pick : undefined}
                        style={{
                            padding: '6px 10px',
                            borderRadius: 8,
                            fontSize: 13.5,
                            color: isSelected ? tokens.text : tokens.textDim,
                            background: isSelected ? tokens.pillBg : 'transparent',
                            fontWeight: isSelected ? 600 : 400,
                        }}
                    >
                        {t(item.label)}
                    </a>
                );
            })}
        </nav>
    );
}
