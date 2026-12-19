export default function livekit() {
    return {
        name: 'livekit', root: import.meta.dirname, contract: 13,
        gives: { 'app:part': { ios: {}, android: {} } },
    };
}
