export default function mapbox() {
    return {
        name: 'mapbox', root: import.meta.dirname, contract: 13,
        gives: { 'app:part': { ios: {}, android: {} } },
    };
}
