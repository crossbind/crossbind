'use client';

import { useEffect } from 'react';

// The page's script calls the native code in the browser alone, once the page has rendered.
export default function Page() {
    useEffect(() => {
        import('../src/main.js');
    }, []);
    return <p id="message">loading</p>;
}
