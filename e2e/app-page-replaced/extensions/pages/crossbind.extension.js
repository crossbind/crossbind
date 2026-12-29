// Makes a second page out of the app's own, and puts it in the first one's place.
export default function pages() {
    return {
        name: 'pages',
        contract: 14,
        root: import.meta.dirname,
        gives: { 'app:part': { sources: ['pages.cpp'] } },
    };
}
