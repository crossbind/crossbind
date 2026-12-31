import { flushSync } from 'preact/compat';
import { useLayoutEffect, useRef, useState } from 'react';
import { screenStack, transition } from '@crossbind/extension-native-ui/page';
import '@crossbind/extension-native-ui/motion.css';
import { IN_APP } from './phone.js';

// Browser pages keep the area's own back buttons and scroll positions.
function browserStack() {
    const entries = [];
    return {
        get depth() { return entries.length; },
        push(show, undo) { entries.push(undo); show(); },
        back() { entries.pop()?.(); },
    };
}

// The pages under an area, each opened over its root in the platform's motion: iOS's swipe from the edge, Android's
// Back, the area's own tab pressed again (`again`) and the page's back() close it. A page opens at its top, and the
// root comes back where its user left it. `root` is the area's outermost element, inside its scroller.
export function usePages({ isShown, again }) {
    const [stack] = useState(IN_APP ? screenStack : browserStack);
    const root = useRef(null);
    const view = () => root.current.closest('.view');
    const buttons = () => [...root.current.querySelectorAll('button')];
    const shown = (update, top) => () => {
        flushSync(update);
        view().scrollTo(0, top);
    };
    // Run as the press is drawn: any later, the second could close a page the next press has opened.
    useLayoutEffect(() => stack.rest?.(!isShown), [isShown]);
    useLayoutEffect(() => {
        if (!again || !isShown) return;
        if (stack.depth > 0) stack.back();
        else view().scrollTo({ top: 0, behavior: 'smooth' });
    }, [again]);
    return {
        root,
        open: (show, undo) => {
            const back = shown(undo, view().scrollTop);
            // A keyboard and a TV's remote go on from the button that opened the page.
            const opener = buttons().findIndex((button) => button.matches(':focus-visible'));
            stack.push(shown(show, 0), () => {
                back();
                buttons()[opener]?.focus({ preventScroll: true });
            });
        },
        // One page in another's place, whose way back stays the same.
        replace: (show) => IN_APP ? transition(shown(show, 0)) : shown(show, 0)(),
        back: () => stack.back(),
    };
}
