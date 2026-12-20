import { useEffect, useState } from 'preact/hooks';

export const PHONE = '(max-width: 760px)';

export function useMedia(query) {
    const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
    useEffect(() => {
        const media = window.matchMedia(query);
        const read = () => setMatches(media.matches);
        read();
        media.addEventListener('change', read);
        return () => media.removeEventListener('change', read);
    }, [query]);
    return matches;
}
