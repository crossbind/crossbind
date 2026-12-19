import { createContext, createElement, useContext, useId, useLayoutEffect, useRef, useState } from 'react';
import * as native from './renderer.js';
import { createTree } from './marker-tree.js';

const Context = createContext(null);

export function NativeView({ children, className, style, origin, onError, direction, spacing, padding,
    alignItems, justifyContent, animationDuration, animationCurve, nativeStyle }) {
    const parent = useContext(Context);
    const [tree] = useState(createTree);
    const anchor = useRef(null);
    const container = useRef(null);
    useLayoutEffect(() => tree.configure({ direction, spacing, padding, alignItems, justifyContent, animationDuration, animationCurve, nativeStyle }, onError));
    useLayoutEffect(() => tree.connect(anchor.current, container.current, origin), [tree, origin]);
    if (parent) throw new TypeError('native-ui: nest a Stack inside NativeView');
    return createElement('div', { ref: anchor, className, style },
        createElement('span', { ref: container, hidden: true, 'aria-hidden': true },
            createElement(Context.Provider, { value: tree }, children)));
}

function useMarker(node, children) {
    const tree = useContext(Context);
    const element = useRef(null);
    const key = useId();
    useLayoutEffect(() => tree.register(element.current, { ...node, key }));
    if (!tree) throw new TypeError('native-ui: missing NativeView');
    return createElement('span', { ref: element }, children);
}

export function Stack({ children, ...layout }) {
    return useMarker(native.Stack(layout), children);
}
export function Text(props) { return useMarker(native.Text(props)); }
export function Image(props) { return useMarker(native.Image(props)); }
export function Switch(props) { return useMarker(native.Switch(props)); }
export function Button(props) { return useMarker(native.Button(props)); }
export function TextInput(props) { return useMarker(native.TextInput(props)); }
export function ScrollView({ children, ...layout }) {
    return useMarker(native.ScrollView(layout), children);
}
export function Slider(props) { return useMarker(native.Slider(props)); }
export function ProgressView(props) { return useMarker(native.ProgressView(props)); }
export function Picker(props) { return useMarker(native.Picker(props)); }
export function DatePicker(props) { return useMarker(native.DatePicker(props)); }
export function SegmentedControl(props) { return useMarker(native.SegmentedControl(props)); }
export function Stepper(props) { return useMarker(native.Stepper(props)); }
export function SearchBar(props) { return useMarker(native.SearchBar(props)); }
export function Menu(props) { return useMarker(native.Menu(props)); }
export function ContextMenu(props) { return useMarker(native.ContextMenu(props)); }
export function ActivityIndicator(props) { return useMarker(native.ActivityIndicator(props)); }
