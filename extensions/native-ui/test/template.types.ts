import type { ComponentProps } from 'svelte';
import type * as svelte from '@crossbind/extension-native-ui/svelte';
import type * as vue from '@crossbind/extension-native-ui/vue';

type VueSwitch = InstanceType<typeof vue.Switch>['$props'];
type SvelteSwitch = ComponentProps<typeof svelte.Switch>;

const toggle: VueSwitch & SvelteSwitch = {
    nativeStyle: { color: '#123456', fontWeight: 'medium' },
    accessibility: { label: 'Share trail', hint: 'Anyone with the link' },
    label: 'Share', value: true, onChange: enabled => enabled.valueOf(),
};
const stack: InstanceType<typeof vue.Stack>['$props'] & ComponentProps<typeof svelte.Stack> = {
    nativeStyle: { border: { width: 1, color: '#abc123' } },
    spacing: 6, direction: 'horizontal', height: 56, flex: 1, alignItems: 'stretch', justifyContent: 'end',
};
// @ts-expect-error native switches accept boolean values
const invalidVue: VueSwitch = { ...toggle, value: 'true' };
// @ts-expect-error native switches accept boolean values
const invalidSvelte: SvelteSwitch = { ...toggle, value: 1 };
// @ts-expect-error a callback is required
const invalidButton: ComponentProps<typeof svelte.Button> = { label: 'Send' };
// @ts-expect-error a callback is required
const invalidVueButton: InstanceType<typeof vue.Button>['$props'] = { label: 'Send' };
void [stack, invalidVue, invalidSvelte, invalidButton, invalidVueButton];

const slider: InstanceType<typeof vue.Slider>['$props'] & ComponentProps<typeof svelte.Slider> = {
    label: 'Volume', value: 0.2, onChange: value => value.toFixed(2),
};
const picker: InstanceType<typeof vue.Picker>['$props'] & ComponentProps<typeof svelte.Picker> = {
    label: 'Priority', value: 'Low', items: ['Low', 'High'], onChange: item => item.toLowerCase(),
};
// @ts-expect-error a text field requires its string value
const badText: ComponentProps<typeof svelte.TextInput> = { label: 'Name', onChange() {} };
// @ts-expect-error a date picker requires a string value
const badDate: InstanceType<typeof vue.DatePicker>['$props'] = { label: 'Due', value: 2028, onChange() {} };
void [slider, picker, badText, badDate];

const segments: InstanceType<typeof vue.SegmentedControl>['$props'] & ComponentProps<typeof svelte.SegmentedControl> = {
    label: 'Filter', value: 'All', items: ['All', 'Saved'], onChange: item => item.trim(),
};
const stepper: InstanceType<typeof vue.Stepper>['$props'] & ComponentProps<typeof svelte.Stepper> = {
    label: 'Seats', min: 0, max: 8, step: 2, value: 2, onChange: seats => seats.toFixed(),
};
const search: InstanceType<typeof vue.SearchBar>['$props'] & ComponentProps<typeof svelte.SearchBar> = {
    label: 'Search', value: '', onChange: query => query.trim(), onSubmit: query => query.trim(),
};
const menu: InstanceType<typeof vue.Menu>['$props'] & ComponentProps<typeof svelte.Menu> = {
    label: 'Options', items: ['Save'], onSelect: item => item.trim(),
};
const context: InstanceType<typeof vue.ContextMenu>['$props'] & ComponentProps<typeof svelte.ContextMenu> = {
    ...menu, onPress() {},
};
const spinner: InstanceType<typeof vue.ActivityIndicator>['$props'] & ComponentProps<typeof svelte.ActivityIndicator> = {
    label: 'Loading', animating: true,
};
void [segments, stepper, search, context, spinner];
