export default function clerk() {
    return {
        name: 'clerk', root: import.meta.dirname, contract: 13,
        gives: { 'app:part': { ios: {}, android: {} } },
    };
}
