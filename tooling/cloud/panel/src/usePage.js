import { useCallback, useLayoutEffect, useRef, useState } from 'preact/hooks';
import { readPage } from './api.js';
import { createReads } from './reads.js';

// A page's data, read again for each address and workspace. `data` belongs to the address it was read for, so a page never
// draws another's; `shell` is the last answer's, so the header stays while the next page loads. `refresh` reads the open
// page again and keeps what is drawn until the answer comes; asked by a page that was left, it reads nothing (reads.js).
export function usePage(name, query) {
    const key = JSON.stringify([name, query]);
    const [answer, setAnswer] = useState({});
    const [shell, setShell] = useState(null);
    const [tries, setTries] = useState(0);
    const reads = useRef(null);
    reads.current ??= createReads((wanted, signal) => readPage(...JSON.parse(wanted), signal), (wanted, data) => {
        setShell(data);
        setAnswer({ key: wanted, data });
    });
    reads.current.show(key);

    const load = useCallback(() => reads.current.read(key), [key]);

    useLayoutEffect(() => {
        load().catch((error) => {
            setAnswer({ key, error });
            // A page that is not there, opened first, still has the header: the workspaces are read alone.
            if (!shell && name !== 'shell') readPage('shell', {}).then((data) => setShell((kept) => kept ?? data), () => {});
        });
        return () => reads.current.stop();
    }, [load, tries]);

    const { data, error } = answer.key === key ? answer : {};
    const retry = () => {
        setAnswer({});
        setTries(tries + 1);
    };
    return { data, error, shell, retry, refresh: load };
}
