import { createNativeJobQueue, openNativeBuffer, runNative, runNativeBatch, snapshotNativeInput,
    type AppJobs, type NativeBuffer, type NativeInputSnapshot, type NativeJobQueue } from '@crossbind/extension-app/page';

export const jobs = {
    workers: 2,
    maxOutstanding: 4,
    bufferBudgetBytes: 32 * 1024 * 1024,
} satisfies AppJobs;

export async function total(input: Uint8Array, signal: AbortSignal): Promise<number> {
    const buffer = await openNativeBuffer<number>('jobprobe.bytes', input);
    try {
        return await buffer.move({ signal });
    } finally {
        await buffer.dispose();
    }
}

export async function direct(input: Uint8Array, signal: AbortSignal): Promise<[number, number[]]> {
    return [await runNative<number>('jobprobe.bytes', input, { signal }),
        await runNativeBatch<number>('jobprobe.bytes', [input, new ArrayBuffer(1)] as const, { signal })];
}

const queue: NativeJobQueue = createNativeJobQueue({ concurrency: 2, maxPending: 6, maxPendingBytes: 1024 * 1024 });
export function queued(input: Uint8Array, signal: AbortSignal): Promise<[number, number[]]> {
    return Promise.all([queue.run<number>('jobprobe.bytes', input, { signal }),
        queue.runBatch<number>('jobprobe.bytes', [input, new ArrayBuffer(1)] as const, { signal })]);
}

export function repeated(input: Uint8Array, signal: AbortSignal): Promise<[number, number[]]> {
    const snapshot: NativeInputSnapshot = snapshotNativeInput(input);
    return Promise.all([queue.run<number>('jobprobe.bytes', snapshot, { signal }),
        runNativeBatch<number>('jobprobe.bytes', [snapshot, input])]);
}

async function invalid(buffer: NativeBuffer<number>) {
    // @ts-expect-error A byte count alone is not a snapshot.
    await queue.run('jobprobe.bytes', { byteLength: 4 });
    // @ts-expect-error The native buffer is an owned host resource.
    snapshotNativeInput(buffer);
    // @ts-expect-error A snapshot does not expose a writable view.
    snapshotNativeInput(new ArrayBuffer(1))[0] = 0;
    // @ts-expect-error Waiting inputs need an explicit budget.
    createNativeJobQueue({ concurrency: 2, maxPending: 3 });
    // @ts-expect-error A queued input must also be byte-oriented.
    await queue.run('jobprobe.bytes', new Uint16Array(1));
    // @ts-expect-error A queued batch returns an array.
    const result: number = await queue.runBatch<number>('jobprobe.bytes', [new Uint8Array(1)]);
    // @ts-expect-error A batch resolves with an array of results.
    const scalar: number = await runNativeBatch<number>('jobprobe.bytes', [new Uint8Array(1)]);
    // @ts-expect-error The direct path also requires byte inputs.
    await runNative('jobprobe.bytes', new Uint16Array(1));
    // @ts-expect-error A raw JS buffer is not owned by a native job.
    const forged: NativeBuffer<number> = new ArrayBuffer(8);
    // @ts-expect-error The native job determines its result type.
    const text: string = await buffer.move();
    // @ts-expect-error A job cannot change the application policy.
    await buffer.move({ workers: 3 });
    // @ts-expect-error Input must be byte-oriented.
    await openNativeBuffer('jobprobe.bytes', new Uint16Array(2));
    // @ts-expect-error The host determines ownership.
    buffer.state = 'ready';
    // @ts-expect-error An explicit job policy needs a buffer budget.
    const missingBudget: AppJobs = { workers: 2, maxOutstanding: 4 };
}
