import { device } from '@crossbind/core-app-page';

const animations = new WeakMap();
export async function animatePage(update, direction = 'forward', event, signal) {
    if (event?.hasUAVisualTransition || !document.startViewTransition
        || matchMedia('(prefers-reduced-motion: reduce)').matches
        || !['ios', 'android'].includes(device.platform)) {
        return update();
    }
    const root = document.documentElement;
    const motion = `${device.platform}-${direction}`;
    const owner = {};
    animations.set(root, owner);
    root.dataset.cbMotion = motion;
    let animation;
    const skip = () => animation?.skipTransition?.();
    try {
        animation = document.startViewTransition(update);
        // One skipped was never ready, which is no error.
        animation.ready?.catch(() => {});
        signal?.addEventListener('abort', skip, { once: true });
        await animation.finished;
    } finally {
        signal?.removeEventListener('abort', skip);
        if (animations.get(root) === owner) {
            animations.delete(root);
            if (root.dataset.cbMotion === motion) delete root.dataset.cbMotion;
        }
    }
}
