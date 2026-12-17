import {
    initNative, benchNoop, benchAdd, benchClockMs, benchArch, benchLength, benchSum, benchTimedSum, benchEcho, benchFail,
    benchEmit, benchEmit4, benchEmit8, benchVisit, benchTimedEmit, benchTimedEmit4, benchTimedEmit8,
    benchCallback, BenchCounter, BenchRect, BenchTracked, allocBuffer, writeBuffer, readBuffer, releaseCallback,
} from './native/bench.h';

export { initNative };
// Imported names are live bindings assigned when initNative resolves.
export const bindings = () => ({
    benchNoop, benchAdd, benchClockMs, benchArch, benchLength, benchSum, benchTimedSum, benchEcho, benchFail,
    benchEmit, benchEmit4, benchEmit8, benchVisit, benchTimedEmit, benchTimedEmit4, benchTimedEmit8,
    benchCallback, BenchCounter, BenchRect, BenchTracked, allocBuffer, writeBuffer, readBuffer, releaseCallback,
});
