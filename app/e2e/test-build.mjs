// What a test build of the app (CROSSBIND_APP_E2E=1) and its run share. The build is an app of its own beside the one a
// user installs: its own id, so that its package, its data folder and its token's item in the system's store are its
// own, and the run's stand-in for crossbind cloud on the device's loopback, which adb reverse forwards on Android. The
// ports are below the ones a system gives a process's own connections: Linux's from 32768, macOS's and Windows' from
// 49152.
export const TEST_ID = 'dev.crossbind.lab.e2e';
export const RUN_PORT = 27852;
export const CLOUD_PORT = 27853;
export const SNAPSHOTS_PORT = 27854;
// The run's own listener for the ways off the device a frame's code tries (e2e/ways.mjs): HTTP by path, and the ports a
// peer connection's STUN (UDP) and TURN (TCP) servers and a preconnect take, the frame's apart from the page's own.
export const WAYS = Object.freeze({
    http: 27855, stun: 27856, stunPage: 27857, turn: 27856, turnPage: 27857, preconnect: 27858, preconnectPage: 27859,
});
export const TEST_CLOUD = Object.freeze({ cloud: `http://127.0.0.1:${CLOUD_PORT}`, snapshots: `http://127.0.0.1:${SNAPSHOTS_PORT}` });
// The run answers for the updates of the page as well. Anyone can make this key's private half, the SHA-256 of
// "crossbind Lab e2e updates" in base64: it signs updates of a test build alone.
export const TEST_UPDATES = Object.freeze({
    pageUrl: `http://127.0.0.1:${RUN_PORT}/updates/{platform}-{native}.page-update`,
    publicKey: 'T6P/1lLsBwWt//mU/Qs1J66gXRbktN0M9zN084wtYrQ=',
});
