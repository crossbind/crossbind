import { performance, PerformanceObserver } from 'node:perf_hooks';
import { getHeapStatistics } from 'node:v8';
import { requestSpans } from './spans.mjs';

// Process-wide counters include the JS recorder. Keep GC delivery and
// optional post-collection memory readings outside the measured interval.
export async function traceNode(target, module) {
    const environment = { runtime: target, platform: process.platform, arch: process.arch,
        thread: 'node-main', deviceKind: 'host', version: process.version };
    global.gc?.();
    const events = [];
    const observer = new PerformanceObserver(list => events.push(...list.getEntries()));
    observer.observe({ entryTypes: ['gc'] });
    try {
        const before = process.memoryUsage();
        const initial = getHeapStatistics().total_allocated_bytes;
        const cpu = process.cpuUsage();
        const start = performance.now();
        const spans = await requestSpans(module, false, environment);
        const end = performance.now();
        const cpuUs = process.cpuUsage(cpu);
        const allocated = getHeapStatistics().total_allocated_bytes;
        const after = process.memoryUsage();
        const processPeakKiB = process.resourceUsage().maxRSS;
        await new Promise(resolve => setImmediate(resolve));
        events.push(...observer.takeRecords());
        const gc = events.filter(e => e.startTime >= start && e.startTime < end);
        const collected = typeof global.gc === 'function';
        if (collected) global.gc();
        const afterGC = collected ? process.memoryUsage() : null;
        return { target, spans, process: {
            elapsedMs: end - start, cpuUs, processPeakKiB, before, after, afterGC,
            v8AllocatedBytes: Number.isFinite(allocated - initial) ? allocated - initial : null,
            gcCount: gc.length, gcMs: gc.reduce((total, e) => total + e.duration, 0),
        } };
    } finally {
        observer.disconnect();
    }
}
