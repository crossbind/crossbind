import type { NativeNode } from './renderer.js';
export namespace JSX {
    type Element = NativeNode;
    interface ElementChildrenAttribute { children: unknown }
    interface IntrinsicAttributes { key?: string }
    interface IntrinsicElements {}
}
export declare function jsx<P>(component: (props: P) => NativeNode, props: P, key?: string): NativeNode;
export { jsx as jsxs, jsx as jsxDEV };
