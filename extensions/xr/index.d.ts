export default function xr(): { name: 'xr'; contract: 13; root: string };
export type Vector3 = readonly [number, number, number];
export interface SelectEvent { readonly target: Box | Text | null }
export interface SkyOptions {
    id?: string;
    color?: string;
}
interface ObjectOptions extends SkyOptions {
    position?: Vector3;
    rotation?: Vector3;
    onSelect?: (event: SelectEvent) => void;
}
export interface BoxOptions extends ObjectOptions { size?: number | Vector3 }
export interface TextOptions extends ObjectOptions { size?: number; text: string }
declare class Node {
    readonly id: string;
    get color(): string;
    set color(value: string | undefined);
}
declare class Object3D extends Node {
    get position(): Vector3;
    set position(value: Vector3 | undefined);
    get rotation(): Vector3;
    set rotation(value: Vector3 | undefined);
    onSelect?: (event: SelectEvent) => void;
}
export class Sky extends Node {
    constructor(options?: SkyOptions);
}
export class Box extends Object3D {
    constructor(options?: BoxOptions);
    get size(): Vector3;
    set size(value: number | Vector3 | undefined);
}
export class Text extends Object3D {
    constructor(options: TextOptions);
    text: string;
    get size(): number;
    set size(value: number | undefined);
}
export type SceneObject = Box | Text | Sky;
export type SnapshotObject = Readonly<{
    id: string;
    color: string;
    position: Vector3;
    rotation: Vector3;
} & ({ type: 'box'; size: Vector3 } | { type: 'text'; size: number; text: string })>;
export interface SceneSnapshot {
    readonly background: string;
    readonly objects: readonly SnapshotObject[];
}
export class Scene {
    add(...objects: SceneObject[]): this;
    remove(...objects: SceneObject[]): this;
    get(id: string): SceneObject | undefined;
    snapshot(): SceneSnapshot;
}
export interface StartOptions {
    backend?: 'web' | 'native';
    mode?: 'immersive-vr' | 'preview';
    handTracking?: boolean;
    passthrough?: boolean;
    canvas?: HTMLCanvasElement;
    /** Up to four static compositor panels. Unsupported runtimes draw them in the scene. */
    layers?: readonly import('./layers.js').PanelLayer[];
}
type Unsubscribe = () => void;
export interface Session {
    readonly backend: 'web' | 'native';
    readonly mode: 'immersive-vr' | 'preview';
    readonly canvas: HTMLCanvasElement | null;
    readonly ended: boolean;
    /** Whether the headset draws the panels itself. */
    readonly compositionLayers: boolean;
    render(scene: Scene): void;
    onSelect(fn: (event: SelectEvent) => void): Unsubscribe;
    onEnd(fn: () => void): Unsubscribe;
    onError(fn: (error: unknown) => void): Unsubscribe;
    onFrame(fn: (timeInMs: number) => void): Unsubscribe;
    /** Steps with each of the headset's frames, by the page's time in milliseconds. A pending step skips the next frame. */
    startSimulation(simulation: { step(timeInMs: number): void | Promise<void> }): Unsubscribe;
    end(): Promise<void>;
}
export const XR: {
    isSupported(options?: StartOptions): Promise<boolean>;
    start(options?: StartOptions): Promise<Session>;
};
