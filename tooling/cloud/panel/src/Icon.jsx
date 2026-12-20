const PATHS = {
    plus: 'M12 5v14M5 12h14',
    check: 'M5 12l5 5 9-10',
    back: 'M15 6l-6 6 6 6',
    link: 'M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7',
    copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
    again: 'M4 12a8 8 0 1 0 2.5-5.8M4 4v5h5',
    more: 'M5 12h.01M12 12h.01M19 12h.01',
    search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5',
    close: 'M6 6l12 12M18 6L6 18',
};

export default function Icon({ name, size = 16 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={name === 'more' ? 3 : 2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={PATHS[name]} />
        </svg>
    );
}
