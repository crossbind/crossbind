import { useCallback, useEffect, useState } from 'react';
import { paletteOf, THEME_KEY } from './theme.js';

function paint(theme) {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', paletteOf(theme === 'light').bg);
}

// index.html's script has painted the stored theme before this runs, so the hook only catches up with it, after
// hydration: Preact's hydrate() writes no props onto existing DOM, so the first render has to be the prerendered one.
export function useTheme() {
    const [theme, setTheme] = useState('light');

    useEffect(() => {
        if (document.documentElement.dataset.theme === 'dark') setTheme('dark');
    }, []);

    // Only an explicit toggle is stored; a visitor who never touched it gets the light theme.
    const toggleTheme = useCallback(() => {
        const next = theme === 'light' ? 'dark' : 'light';
        try {
            localStorage.setItem(THEME_KEY, next);
        } catch {
            // Private-mode browsers reject writes; the in-memory theme still works.
        }
        paint(next);
        setTheme(next);
    }, [theme]);

    return [theme, toggleTheme];
}
