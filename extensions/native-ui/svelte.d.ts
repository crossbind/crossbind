import type { Component, Snippet } from 'svelte';
export type { NativeStyle, NativeColor, NativeTextStyle, NativeAccessibility, NativeButtonAccessibility } from './renderer.js';
import type * as props from './template.js';

export const NativeView: Component<props.NativeViewProps & {
    class?: string;
    style?: string;
    children?: Snippet;
}>;
export const Stack: Component<props.StackProps & { children?: Snippet }>;
export const Text: Component<props.TextProps & { children: Snippet }>;
export const Image: Component<props.ImageProps>;
export const Button: Component<props.ButtonProps>;
export const Switch: Component<props.SwitchProps>;
export const TextInput: Component<props.TextInputProps>;
export const ScrollView: Component<props.ScrollViewProps & { children?: Snippet }>;
export const Slider: Component<props.SliderProps>;
export const ProgressView: Component<props.ProgressViewProps>;
export const Picker: Component<props.PickerProps>;
export const DatePicker: Component<props.DatePickerProps>;
export const SegmentedControl: Component<props.SegmentedControlProps>;
export const Stepper: Component<props.StepperProps>;
export const SearchBar: Component<props.SearchBarProps>;
export const Menu: Component<props.MenuProps>;
export const ContextMenu: Component<props.ContextMenuProps>;
export const ActivityIndicator: Component<props.ActivityIndicatorProps>;
