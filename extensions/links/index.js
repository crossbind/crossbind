export default function links() {
    return {
        name: 'links',
        contract: 13,
        root: import.meta.dirname,
        gives: {
            'app:part': {
                sources: ['native/links.cpp'],
            },
        },
    };
}
