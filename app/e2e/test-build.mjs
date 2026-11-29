// What a test build of the app (CROSSBIND_APP_E2E=1) and its run share. The build is an app of its own beside the one a
// user installs: its own id, so that its package, its data folder and its token's item in the system's store are its
// own, and the run's stand-in for crossbind cloud on the device's loopback, which adb reverse forwards on Android. The
// ports are below the ones a system gives a process's own connections: Linux's from 32768, macOS's and Windows' from
// 49152.
export const TEST_ID = 'dev.crossbind.app.e2e';
export const RUN_PORT = 27852;
export const CLOUD_PORT = 27853;
export const SNAPSHOTS_PORT = 27854;
export const TEST_CLOUD = Object.freeze({ cloud: `http://127.0.0.1:${CLOUD_PORT}`, snapshots: `http://127.0.0.1:${SNAPSHOTS_PORT}` });
