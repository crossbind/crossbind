export default function pageLocation() {
    return {
        name: 'page-location',
        contract: 13,
        root: import.meta.dirname,
        gives: {
            'app:part': {
                // WKWebView gives a macOS page no location of its own.
                macos: { sources: ['native/darwin.mm'], frameworks: ['CoreLocation'] },
            },
        },
    };
}
