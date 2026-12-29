import type { Vector3 } from './index.js';

export interface PanelPose {
    id: string;
    /** Width and height in metres. */
    size: readonly [number, number];
    position?: Vector3;
    rotation?: Vector3;
}
export interface PanelLayer extends PanelPose {
    width: number;
    height: number;
    /** Unpremultiplied sRGB RGBA8 in row order, starting at the top left. */
    pixels: Uint8Array;
}
/** Capture the current contents of a Canvas2D surface once. */
export function panelFromCanvas(canvas: HTMLCanvasElement | OffscreenCanvas, options: PanelPose): PanelLayer;
