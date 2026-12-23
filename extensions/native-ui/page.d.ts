export * from './renderer.js';

export interface Item {
    id: string;
    title: string;
    /** Optional SF Symbol for a tab on Apple platforms. */
    symbol?: string;
}
export interface Choices {
    title: string;
    items: readonly Item[];
    signal?: AbortSignal;
}
export interface RowChoices extends Choices {
    /** A quieter second line, on Windows after the title. A native filter looks in both. */
    items: readonly (Item & { subtitle?: string })[];
}
export type Release = () => void;

export interface ViewOptions<Event> {
    /** Ancestor pinned to the visible viewport, when the page manages keyboard panning. */
    origin?: HTMLElement;
    onMessage?: (event: Event) => void;
    signal?: AbortSignal;
}
export interface ViewHandle {
    refresh(): void;
    dispose(): void;
}
export declare const views: {
    mount<Event = unknown>(name: string, element: HTMLElement,
        options?: ViewOptions<Event> & { props?: Record<string, unknown> }):
        Promise<ViewHandle & { update(options: Record<string, unknown>): Promise<unknown> }>;
};
export interface TextInputEvent {
    kind: 'change' | 'submit' | 'focus' | 'blur';
    value: string;
}
export declare const textInput: {
    mount(element: HTMLElement, options: ViewOptions<TextInputEvent> & {
        label: string; value?: string; placeholder?: string;
    }): Promise<ViewHandle & {
        focus(): Promise<void>; blur(): Promise<void>;
        setValue(text: string): Promise<void>; submit(): Promise<void>;
    }>;
};

interface BarOptions {
    title: string;
    tabs?: readonly Item[];
    selected?: string;
    actions?: readonly Item[];
    /** The selected tab's and the actions' colour on phones. Defaults to the system's. */
    accentColor?: import('./renderer.js').NativeColor;
}
/** Tabs alone take no top bar, and need no title. */
interface TabOptions extends Omit<BarOptions, 'title' | 'tabs' | 'actions'> {
    title?: undefined;
    tabs: readonly Item[];
    actions?: undefined;
}
interface PageBarOptions {
    /** While the bars are mounted, ends the page above the keyboard on iOS, as on Android. Defaults to false. */
    keyboardResize?: boolean;
}
type BarSelection = (event: { kind: 'tab' | 'action'; id: string }) => void;
export declare const controls: {
    mount(options: (BarOptions | TabOptions) & PageBarOptions, onSelect: BarSelection): Promise<Release>;
    /** Selects a tab, with no event, or hides the bars and gives the page their room. Phones only. */
    update(changes: { selected?: string; hidden?: boolean }): Promise<void>;
};
export interface ScreenOptions extends BarOptions {
    /** Fills the screen below the toolbar, or sizes to its content above a list. */
    content: import('./renderer.js').NativeNode;
    onSelect?: BarSelection;
}
export interface ScreenHandle {
    render(options: ScreenOptions): Promise<void>;
    dispose(): void;
}
interface ScreenLifetime {
    signal?: AbortSignal;
    /** Optional navigationStack marker. Only its hidden attribute controls visibility. */
    route?: HTMLElement;
}
type ScreenList<T> = Omit<ListOptions<T>, 'origin' | 'signal'>;
export declare const screen: {
    mount<T extends { id: string }>(options: ScreenOptions & {
        list: ScreenList<T> & { renderItem(item: T, index: number): ListRow };
    }, lifetime?: ScreenLifetime): Promise<ScreenHandle & { list: ListHandle<T> }>;
    mount(options: ScreenOptions & { list: ScreenList<ListItem> }, lifetime?: ScreenLifetime):
        Promise<ScreenHandle & { list: ListHandle }>;
    mount(options: ScreenOptions, lifetime?: ScreenLifetime): Promise<ScreenHandle>;
};
export declare const haptics: {
    selection(): Promise<void>;
    impact(weight?: 'light' | 'medium' | 'heavy'): Promise<void>;
    notification(result: 'success' | 'warning' | 'error'): Promise<void>;
};
export declare const keyboard: {
    /** Height in platform points or dp. Android's host already insets the page. */
    onChange(listener: (state: { visible: boolean; height: number }) => void): Promise<Release>;
    dismiss(): Promise<void>;
};
export declare const actions: { show(options: Choices): Promise<string | null> };
export type SheetDetent = 'medium' | 'large';
interface SheetHeights {
    /** Available heights, smallest first. Defaults to both. */
    detents?: readonly [SheetDetent] | readonly ['medium', 'large'];
    /** Defaults to the first available height. */
    initialDetent?: SheetDetent;
}
export interface SheetOptions extends RowChoices, SheetHeights {
    content?: never;
    onChange?: never;
    validate?: never;
    /** Enables native filtering. Selection still returns the original id. */
    searchPlaceholder?: string;
}
export type SheetPart = ListText | ListRow
    | { type: 'input'; id: string; label: string; value?: string; required?: boolean }
    | { type: 'toggle'; id: string; label: string; value?: boolean }
    | { type: 'button'; id: string; label: string };
export interface ContentSheetOptions<Parts extends readonly SheetPart[] = readonly SheetPart[]> extends SheetHeights {
    title: string;
    /** 1–64 native parts. Forms need at least one button. */
    content: Parts;
    items?: never;
    searchPlaceholder?: never;
    signal?: AbortSignal;
    /** Called on opening (field is null) and after user edits. A newer edit aborts the previous callback. */
    onChange?: (values: SheetResult<Parts>['values'], field: keyof SheetResult<Parts>['values'] | null,
        signal: AbortSignal) => SheetChanges<Parts> | void | Promise<SheetChanges<Parts> | void>;
    /** Return a message to keep the sheet open, or null/void to accept the submission. */
    validate?: (result: SheetResult<Parts>, signal: AbortSignal) => string | null | void | Promise<string | null | void>;
}
export interface SheetChanges<Parts extends readonly SheetPart[]> {
    /** Writes do not recursively trigger onChange. */
    values?: Partial<SheetResult<Parts>['values']>;
    /** Replaces the hidden set. Hidden fields retain their values and skip required checks. */
    hidden?: readonly (keyof SheetResult<Parts>['values'])[];
}
export type SheetResult<Parts extends readonly SheetPart[]> = {
    action: Extract<Parts[number], { type: 'button' }>['id'];
    values: {
        [Field in Extract<Parts[number], { type: 'toggle' | 'input' }> as Field['id']]:
            Field extends { type: 'toggle' } ? boolean : string;
    };
};
export declare const sheet: {
    present(options: SheetOptions): Promise<string | null>;
    present<const Parts extends readonly SheetPart[]>(options: ContentSheetOptions<Parts>): Promise<SheetResult<Parts> | null>;
};
export interface ListItem {
    id: string;
    title: string;
    subtitle?: string;
}
/** Arrays work directly. For a large source only the requested indices are read. */
export type ListItems<T = ListItem> = readonly T[] | { readonly length: number; at(index: number): T | undefined };
export interface ListText {
    type: 'text';
    text: string;
    bold?: boolean;
}
export type ListPart = ListText
    | { type: 'column'; children: readonly [ListText] | readonly [ListText, ListText] }
    /** A bundled PNG or JPEG under the page root. 48 points/dp, radius 0–24. */
    | { type: 'image'; src: string; radius?: number }
    | { type: 'badge'; value: number | string };
export interface ListRow {
    type: 'row';
    /** One or two text columns, at most one image and one badge, in display order. */
    children: readonly ListPart[];
}
export interface ListOptions<T> {
    label: string;
    items: ListItems<T>;
    initialIndex?: number;
    onSelect?: (id: string, index: number) => void;
    /** Up to three commands, available through swipe and long press. */
    actions?: readonly { id: string; title: string }[];
    onAction?: (action: string, id: string, index: number) => void;
    origin?: HTMLElement;
    signal?: AbortSignal;
}
export interface ListHandle<T = ListItem> extends ViewHandle {
    /** Replace the source or reread the current source from the beginning. */
    reload(items?: ListItems<T>): Promise<void>;
    /** Use the new index for insert and the old index for remove. Update keeps the same id, position and length. */
    applyChange(items: ListItems<T>, change: { type: 'insert' | 'remove' | 'update'; index: number }): Promise<void>;
    /** Zero-based, including records outside the current window. */
    scrollTo(index: number): Promise<void>;
}
export interface ListPage<Row> {
    rows: Row[];
    first: number;
    more: boolean;
    newer: boolean;
}
export interface ListChange<Row> extends ListPage<Row> {
    older: boolean;
    replace: boolean;
    trim: number;
    pin: boolean;
    sent: boolean;
}
export declare const list: {
    open(options: RowChoices): Promise<string | null>;
    mount<T extends { id: string }>(element: HTMLElement, options: ListOptions<T> & {
        renderItem(item: T, index: number): ListRow;
    }): Promise<ListHandle<T>>;
    mount(element: HTMLElement, options: ListOptions<ListItem>): Promise<ListHandle>;
    /** For extensions with their own row renderer. The end index is exclusive. */
    createWindow<Row>(source: {
        readonly length: number;
        rows(from: number, to: number): Row[];
    }, start?: number | 'end'): {
        initial: ListPage<Row> & { target: number };
        change(event: 'older' | 'newer' | 'reading' | 'live' | 'arrived' | 'sent'): ListChange<Row> | undefined;
    };
};
export declare const screens: {
    open<T = unknown>(name: string, options?: Record<string, unknown>, transport?: { signal?: AbortSignal }): Promise<T>;
};
export declare const refresh: { onPull(handler: () => void | Promise<void>): Promise<Release> };
export declare function transition(update: () => void | Promise<void>, direction?: 'forward' | 'back',
    event?: { hasUAVisualTransition?: boolean }): Promise<void>;
/** Retain sibling screens, addressed by id. Predictive gestures capture up to three screen previews. */
export declare function navigationStack(screens: readonly HTMLElement[], options?: { predictive?: boolean }): {
    readonly current: string;
    readonly depth: number;
    push(id: string): Promise<void>;
    replace(id: string): Promise<void>;
    back(): void;
    dispose(): void;
};
/** Screens a page shows over one another from its own state, with no entry in its history. */
export declare function screenStack(): {
    readonly depth: number;
    /** Runs show in the platform's motion. back(), iOS's swipe from the edge and Android's Back run undo. */
    push(show: () => void | Promise<void>, undo: () => void | Promise<void>): Promise<void>;
    back(): Promise<void>;
    /** Leaves the system's ways back to others while another tab of the page shows. */
    rest(resting: boolean): void;
    dispose(): void;
};
export declare function navigation(render: (href: string) => void | Promise<void>,
    options?: { predictive?: boolean }): {
    push(url: string): Promise<void>;
    replace(url: string): Promise<void>;
    back(): void;
    dispose(): void;
};
