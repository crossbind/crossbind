import { useEffect, useState } from 'react';

// Whether the page is as wide as a desktop's, as a tablet's is: a step's lesson beside its bench and the areas in a
// sidebar (styles.css, from the same width on).
const WIDE = '(min-width: 900px)';

export function useWide() {
    const [isWide, setWide] = useState(() => matchMedia(WIDE).matches);
    useEffect(() => {
        const media = matchMedia(WIDE);
        const change = () => setWide(media.matches);
        media.addEventListener('change', change);
        return () => media.removeEventListener('change', change);
    }, []);
    return isWide;
}
