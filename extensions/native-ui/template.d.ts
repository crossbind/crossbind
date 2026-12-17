import type * as native from './renderer.js';

export type StackProps = Omit<Parameters<typeof native.Stack>[0], 'key' | 'children'>;
export interface NativeViewProps extends Omit<StackProps, 'width' | 'height' | 'flex'> {
    animationDuration?: number;
    animationCurve?: 'default' | 'spring';
    origin?: HTMLElement;
    onError?: (error: unknown) => void;
}
export type TextProps = Omit<Parameters<typeof native.Text>[0], 'key' | 'children'>;
export type ImageProps = Omit<Parameters<typeof native.Image>[0], 'key'>;
export type ButtonProps = native.AdapterButtonProps;
export type SwitchProps = Omit<Parameters<typeof native.Switch>[0], 'key'>;
export type TextInputProps = Omit<Parameters<typeof native.TextInput>[0], 'key'>;
export type ScrollViewProps = native.ScrollLayout;
export type SliderProps = Omit<Parameters<typeof native.Slider>[0], 'key'>;
export type ProgressViewProps = Omit<Parameters<typeof native.ProgressView>[0], 'key'>;
export type PickerProps = Omit<Parameters<typeof native.Picker>[0], 'key'>;
export type DatePickerProps = Omit<Parameters<typeof native.DatePicker>[0], 'key'>;
export type SegmentedControlProps = Omit<Parameters<typeof native.SegmentedControl>[0], 'key'>;
export type StepperProps = Omit<Parameters<typeof native.Stepper>[0], 'key'>;
export type SearchBarProps = Omit<Parameters<typeof native.SearchBar>[0], 'key'>;
export type MenuProps = Omit<Parameters<typeof native.Menu>[0], 'key'>;
export type ContextMenuProps = Omit<Parameters<typeof native.ContextMenu>[0], 'key'>;
export type ActivityIndicatorProps = Omit<Parameters<typeof native.ActivityIndicator>[0], 'key'>;
