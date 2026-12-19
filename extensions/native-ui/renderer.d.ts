import type { ViewHandle, ViewOptions } from './page.js';

type HexColor = `#${string}`;
export type NativeColor = HexColor | { light: HexColor; dark: HexColor };
export interface NativeStyle {
    backgroundColor?: NativeColor;
    borderRadius?: number;
    border?: { width: number; color: NativeColor };
    shadow?: number;
    opacity?: number;
}
export interface NativeTextStyle extends NativeStyle {
    color?: NativeColor;
    fontSize?: number;
    fontWeight?: 'regular' | 'medium' | 'semibold' | 'bold' | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900;
}
export interface NativeAccessibility {
    label?: string;
    hint?: string;
    /** Request screen reader focus on mount or when this changes to true. */
    focus?: boolean;
}
export interface NativeButtonAccessibility extends NativeAccessibility {
    selected?: boolean;
    /** Up to eight uniquely named actions. */
    actions?: readonly { label: string; onPress(): void }[];
}
interface Keyed<S extends NativeStyle = NativeStyle> {
    nativeStyle?: S;
    key?: string;
    width?: number;
    height?: number;
    flex?: number;
}
export type NativeChild = NativeNode | null | false | undefined | readonly NativeChild[];
interface StackProps extends Keyed {
    direction?: 'vertical' | 'horizontal';
    alignItems?: 'start' | 'center' | 'end' | 'stretch';
    justifyContent?: 'start' | 'center' | 'end' | 'space-between';
    spacing?: number;
    padding?: number;
    children?: NativeChild;
}
interface TextProps extends Keyed<NativeTextStyle> {
    children: string | number | readonly (string | number)[];
    weight?: 'regular' | 'bold';
    accessibility?: NativeAccessibility & { role?: 'heading' };
}
interface ImageProps extends Keyed { src: string; radius?: number; label?: string; accessibility?: NativeAccessibility }
type ButtonProps = Keyed<NativeTextStyle> & {
    accessibility?: NativeButtonAccessibility;
    label: string;
    disabled?: boolean;
    onPress(): void;
    onSwipe?(direction: 'left' | 'right'): void;
    onDrop?(dragId: string): void;
} & ({ onLongPress?(): void; dragId?: never } | { onLongPress?: never; dragId: string });
type WithoutKey<T> = T extends unknown ? Omit<T, 'key'> : never;
export type AdapterButtonProps = WithoutKey<ButtonProps>;
interface ChangeProps<T, S extends NativeStyle = NativeStyle> extends Keyed<S> {
    accessibility?: NativeAccessibility;
    label: string;
    value: T;
    disabled?: boolean;
    onChange(value: T): void;
}
type SwitchProps = ChangeProps<boolean, NativeTextStyle>;
interface TextInputProps extends ChangeProps<string, NativeTextStyle> { placeholder?: string }
/** Set a viewport height or use a positive flex to share the vertical space of a bounded stack. */
export type ScrollLayout = Omit<StackProps, 'direction' | 'key' | 'children'> & ({ height: number } | { flex: number });
type ScrollViewProps = ScrollLayout & Pick<StackProps, 'key' | 'children'>;
type SliderProps = ChangeProps<number>;
interface ProgressViewProps extends Keyed { label: string; value: number; accessibility?: NativeAccessibility }
interface PickerProps extends ChangeProps<string, NativeTextStyle> { items: readonly string[] }
/** Gregorian calendar date in YYYY-MM-DD format. */
type DatePickerProps = ChangeProps<string>;
interface SegmentedControlProps extends ChangeProps<string> { items: readonly string[] }
/** Integers, with the range evenly divisible by step. Defaults to 0…100 by 1. */
interface StepperProps extends ChangeProps<number> { min?: number; max?: number; step?: number }
interface SearchBarProps extends ChangeProps<string> { placeholder?: string; onSubmit?(query: string): void }
interface MenuProps extends Keyed {
    label: string;
    items: readonly string[];
    disabled?: boolean;
    onSelect(item: string): void;
    accessibility?: NativeAccessibility;
}
interface ContextMenuProps extends MenuProps { onPress(): void }
interface ActivityIndicatorProps extends Keyed { label: string; animating?: boolean; accessibility?: NativeAccessibility }
export type NativeNode =
    | (SegmentedControlProps & { type: 'segments' })
    | (StepperProps & { type: 'stepper' })
    | (SearchBarProps & { type: 'search' })
    | (MenuProps & { type: 'menu' })
    | (ContextMenuProps & { type: 'contextMenu' })
    | (ActivityIndicatorProps & { type: 'activity' })
    | (TextInputProps & { type: 'input' })
    | (ScrollViewProps & { type: 'scroll' })
    | (SliderProps & { type: 'slider' })
    | (ProgressViewProps & { type: 'progress' })
    | (PickerProps & { type: 'picker' })
    | (DatePickerProps & { type: 'date' })
    | (StackProps & { type: 'stack' })
    | (TextProps & { type: 'text' })
    | (ImageProps & { type: 'image' })
    | (ButtonProps & { type: 'button' })
    | (SwitchProps & { type: 'switch' });
export declare function Stack(props: StackProps): NativeNode;
export declare function NativeView(props: Omit<StackProps, 'width' | 'height' | 'flex'> & {
    /** Duration in milliseconds for native layout changes. Defaults to zero. */
    animationDuration?: number;
    animationCurve?: 'default' | 'spring';
}): NativeNode;
export declare function Text(props: TextProps): NativeNode;
export declare function Image(props: ImageProps): NativeNode;
export declare function Button(props: ButtonProps): NativeNode;
export declare function Switch(props: SwitchProps): NativeNode;
export declare function TextInput(props: TextInputProps): NativeNode;
export declare function ScrollView(props: ScrollViewProps): NativeNode;
export declare function Slider(props: SliderProps): NativeNode;
export declare function ProgressView(props: ProgressViewProps): NativeNode;
export declare function Picker(props: PickerProps): NativeNode;
export declare function DatePicker(props: DatePickerProps): NativeNode;
export declare function SegmentedControl(props: SegmentedControlProps): NativeNode;
export declare function Stepper(props: StepperProps): NativeNode;
export declare function SearchBar(props: SearchBarProps): NativeNode;
export declare function Menu(props: MenuProps): NativeNode;
export declare function ContextMenu(props: ContextMenuProps): NativeNode;
export declare function ActivityIndicator(props: ActivityIndicatorProps): NativeNode;
export interface RendererHandle extends ViewHandle {
    render(tree: NativeNode): Promise<void>;
}
export declare const renderer: {
    /** Mount a root Stack into the page's reserved rectangle. */
    mount(element: HTMLElement, tree: NativeNode, options?: Pick<ViewOptions<never>, 'signal' | 'origin'> & {
        /** Set false to send pending renders individually. Defaults to true. */
        batch?: boolean;
    }): Promise<RendererHandle>;
};
