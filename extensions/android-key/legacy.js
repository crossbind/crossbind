// The old app host enumerates its dependencies as app parts until the host is retired.
export default () => ({ name: 'android-key', root: import.meta.dirname, contract: 12, keys: {} });
