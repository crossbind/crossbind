// The host's Node-API addon exposes the Rust example's doubleIt(i32).
exports.load = async () => {
    const initNative = require('./crossbind-e2e-backend-nodejs-native.native.cjs');
    const native = await initNative();
    return native.doubleIt;
};
