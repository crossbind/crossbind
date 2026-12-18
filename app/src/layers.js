import { useEffect, useRef } from 'react';
import { back } from '@crossbind/extension-app/page';

// A layer over an area's root, a page under the area or a sheet, takes Android's Back while it shows, so that Back
// closes what is on top: the newest layer hears it. It lets go as it closes, however it closes.
export function useLayer(isOpen, close) {
    const closing = useRef(close);
    closing.current = close;
    useEffect(() => {
        if (!isOpen) return undefined;
        let isClosed = false;
        let release = null;
        back.take(() => closing.current()).then((letGo) => {
            if (isClosed) letGo();
            else release = letGo;
        });
        return () => {
            isClosed = true;
            release?.();
        };
    }, [isOpen]);
}
