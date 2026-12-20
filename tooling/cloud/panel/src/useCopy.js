import { useEffect, useState } from 'preact/hooks';

const SHOWN = 1800;

// A button that copies says so for a moment, in its own place.
export function useCopy(text) {
    const [isCopied, setIsCopied] = useState(false);
    useEffect(() => {
        if (!isCopied) return undefined;
        const timer = setTimeout(() => setIsCopied(false), SHOWN);
        return () => clearTimeout(timer);
    }, [isCopied]);
    return { isCopied, copy: () => navigator.clipboard.writeText(text).then(() => setIsCopied(true)) };
}
