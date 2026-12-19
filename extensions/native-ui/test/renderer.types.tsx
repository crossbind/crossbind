/** @jsxImportSource @crossbind/extension-native-ui */
import { Stack, NativeView, Text, Image, Switch, Button, renderer, screen } from '../page.js';
import { SegmentedControl, Stepper, SearchBar, Menu, ContextMenu, ActivityIndicator } from '../page.js';
import { ScrollView, TextInput, Slider, ProgressView, Picker, DatePicker } from '../page.js';

export async function checkRenderer(anchor: HTMLElement, signal: AbortSignal) {
    const details = <Stack direction="horizontal" spacing={8}>
        <Image src="/icon.png" radius={16} />
        <Text accessibility={{ role: 'heading', focus: true }} weight="bold" nativeStyle={{ color: { light: '#123456', dark: '#fedcba' }, fontWeight: 800 }}>Count {2}</Text>
    </Stack>;
    const content = <NativeView padding={12} animationDuration={200} animationCurve="spring" alignItems="stretch">
        {details}
        <Switch key="share" label="Share" value={false} onChange={enabled => enabled.valueOf()} />
        <Button label="Close" accessibility={{ actions: [{ label: 'Save', onPress() {} }] }} onLongPress={() => {}} onDrop={id => id.trim()} onSwipe={direction => direction.toUpperCase()} onPress={() => {}} />
        <ScrollView height={280}>
            <TextInput label="Task" value="" onChange={text => text.trim()} />
            <Slider label="Level" value={0.5} onChange={value => value.toFixed(2)} />
            <ProgressView label="Progress" value={0.5} />
            <Picker label="Priority" value="Low" items={['Low', 'High']} onChange={item => item.trim()} />
            <DatePicker label="Day" value="2028-02-29" onChange={day => day.split('-')} />
            <SegmentedControl label="Filter" items={['All', 'New']} value="All" onChange={filter => filter.trim()} />
            <Stepper label="Seats" value={4} min={2} step={2} onChange={count => count.toFixed()} />
            <SearchBar label="Search" value="" onSubmit={query => query.trim()} onChange={query => query.trim()} />
            <Menu label="Menu" items={['New']} onSelect={item => item.trim()} />
            <ContextMenu label="More" items={['Save']} onPress={() => {}} onSelect={item => item.trim()} />
            <ActivityIndicator label="Busy" animating />
        </ScrollView>
    </NativeView>;
    const handle = await renderer.mount(anchor, content, { signal, batch: false });
    await handle.render(Stack({ children: [details, false] }));
    handle.dispose();
    const board = await screen.mount({
        title: 'Board', content, list: {
            label: 'Rows', items: [{ id: 'a', count: 3 }],
            renderItem: row => ({ type: 'row', children: [{ type: 'text', text: row.count.toFixed() }] }),
        },
    }, { route: anchor, signal });
    await board.render({ title: 'Summary', content });
    await board.list.applyChange([], { type: 'remove', index: 0 });
    board.dispose();
    const form = await screen.mount({ title: 'Edit', content });
    // @ts-expect-error a screen without a list has no row operations
    form.list.reload([]);
    form.dispose();
    // @ts-expect-error a switch needs a boolean value
    Switch({ label: 'A', value: 1, onChange() {} });
    // @ts-expect-error a stack only accepts native children
    Stack({ children: 'abc' });
    // @ts-expect-error typography belongs to text-bearing controls
    Stack({ nativeStyle: { fontSize: 20 } });
    // @ts-expect-error a dynamic color needs both variants
    Text({ children: 'abc', nativeStyle: { color: { light: '#abcdef' } } });
    // @ts-expect-error invalid font weight
    Text({ children: 'abc', nativeStyle: { fontWeight: 550 } });
    // @ts-expect-error invalid alignment
    Stack({ alignItems: 'middle' });
    // @ts-expect-error child widths are numeric
    Text({ children: 'abc', width: '50%' });
    // @ts-expect-error a drag and a long press would both claim the same gesture
    Button({ label: 'A', onPress() {}, dragId: 'a', onLongPress() {} });
    // @ts-expect-error unknown curve
    NativeView({ animationCurve: 'bounce' });
    // @ts-expect-error preserve the native switch role
    Switch({ label: 'Share', value: true, onChange() {}, accessibility: { role: 'heading' } });
    // @ts-expect-error a custom action requires its handler
    Button({ label: 'A', onPress() {}, accessibility: { actions: [{ label: 'Save' }] } });
    // @ts-expect-error context menus need a short press action
    ContextMenu({ label: 'A', items: ['Save'], onSelect() {} });
    // @ts-expect-error stepper events carry numbers
    Stepper({ label: 'A', value: 1, onChange(value: string) { return value; } });
    // @ts-expect-error an activity indicator is indeterminate
    ActivityIndicator({ label: 'A', value: 0.5 });
    // @ts-expect-error a button requires a listener
    Button({ label: 'Submit' });
    ScrollView({ children: details, flex: 1 });
    // @ts-expect-error scroll views need a viewport height or flex
    ScrollView({ children: details });
    // @ts-expect-error the slider returns a numeric fraction
    Slider({ label: 'Volume', value: 0, onChange(value: string) { return value; } });
}
