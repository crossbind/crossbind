import type { CSSProperties, ReactElement, ReactNode } from 'react';
export type { NativeStyle, NativeColor, NativeTextStyle, NativeAccessibility, NativeButtonAccessibility } from './renderer.js';
import type * as native from './renderer.js';

export interface StackProps extends Omit<Parameters<typeof native.Stack>[0], 'key' | 'children'> {
    children?: ReactNode;
}

export interface NativeViewProps extends Omit<StackProps, 'width' | 'height' | 'flex'> {
    animationDuration?: number;
    animationCurve?: 'default' | 'spring';
    /** Reserve a nonzero height for the native tree via style or className. */
    style?: CSSProperties;
    className?: string;
    origin?: HTMLElement;
    /** A failed native mount or render releases the tree. Remount to retry. */
    onError?: (error: unknown) => void;
}

export function NativeView(props: NativeViewProps): ReactElement;
export function Stack(props: StackProps): ReactElement;
export function Text(props: Omit<Parameters<typeof native.Text>[0], 'key'>): ReactElement;
export function Image(props: Omit<Parameters<typeof native.Image>[0], 'key'>): ReactElement;
export function Switch(props: Omit<Parameters<typeof native.Switch>[0], 'key'>): ReactElement;
export function Button(props: native.AdapterButtonProps): ReactElement;
export function TextInput(props: Omit<Parameters<typeof native.TextInput>[0], 'key'>): ReactElement;
export function ScrollView(props: native.ScrollLayout & { children?: ReactNode }): ReactElement;
export function Slider(props: Omit<Parameters<typeof native.Slider>[0], 'key'>): ReactElement;
export function ProgressView(props: Omit<Parameters<typeof native.ProgressView>[0], 'key'>): ReactElement;
export function Picker(props: Omit<Parameters<typeof native.Picker>[0], 'key'>): ReactElement;
export function DatePicker(props: Omit<Parameters<typeof native.DatePicker>[0], 'key'>): ReactElement;
export function SegmentedControl(props: Omit<Parameters<typeof native.SegmentedControl>[0], 'key'>): ReactElement;
export function Stepper(props: Omit<Parameters<typeof native.Stepper>[0], 'key'>): ReactElement;
export function SearchBar(props: Omit<Parameters<typeof native.SearchBar>[0], 'key'>): ReactElement;
export function Menu(props: Omit<Parameters<typeof native.Menu>[0], 'key'>): ReactElement;
export function ContextMenu(props: Omit<Parameters<typeof native.ContextMenu>[0], 'key'>): ReactElement;
export function ActivityIndicator(props: Omit<Parameters<typeof native.ActivityIndicator>[0], 'key'>): ReactElement;
