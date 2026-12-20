import { useEffect, useRef, useState } from 'preact/hooks';
import { leaving } from './leaving.js';
import { matchRoute } from './routes.js';

const MOVED = 'crossbind:moved';
const address = () => ({ pathname: window.location.pathname, hash: window.location.hash });

export function go(href, { replace = false, keepScroll = false } = {}) {
    if (!leaving.mayLeave(new URL(href, window.location.href).pathname)) return false;
    window.history[replace ? 'replaceState' : 'pushState'](null, '', href);
    if (!keepScroll) window.scrollTo(0, 0);
    window.dispatchEvent(new Event(MOVED));
    return true;
}

export function useRoute() {
    const [{ pathname, hash }, setAddress] = useState(address);
    const shown = useRef(null);
    shown.current = pathname + hash;
    useEffect(() => {
        const read = () => setAddress(address());
        // Back and Forward have moved the address already: one its person does not leave by is put back.
        const moved = () => {
            if (leaving.mayLeave(window.location.pathname)) read();
            else window.history.pushState(null, '', shown.current);
        };
        window.addEventListener('popstate', moved);
        window.addEventListener(MOVED, read);
        return () => {
            window.removeEventListener('popstate', moved);
            window.removeEventListener(MOVED, read);
        };
    }, []);
    return { pathname, hash, ...(matchRoute(pathname) ?? { name: 'missing' }) };
}

// A link of the panel. A click with a modifier is the browser's: a new tab, a new window, a download. `keepScroll` is for
// one that changes a part of the page.
export function Link({ href, children, keepScroll, ...rest }) {
    const open = (event) => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        go(href, { keepScroll });
    };
    return <a href={href} onClick={open} {...rest}>{children}</a>;
}
