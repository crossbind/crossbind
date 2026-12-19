import { defineComponent, h, inject, onBeforeUnmount, onMounted, onUpdated, provide, ref } from 'vue';
import { createTree } from './marker-tree.js';

const context = Symbol('native-ui');
const alignment = { alignItems: String, justifyContent: String };
const layout = { ...alignment, direction: String, padding: Number, spacing: Number };

export const NativeView = defineComponent({
    name: 'NativeView',
    props: { ...layout, animationDuration: Number, animationCurve: String, nativeStyle: Object, origin: Object, onError: Function },
    setup(props, { slots }) {
        if (inject(context, null)) throw new TypeError('native-ui: nest a Stack inside NativeView');
        const tree = createTree();
        provide(context, tree);
        const anchor = ref(null);
        const container = ref(null);
        let disconnect;
        let origin;
        function sync() {
            const { direction, padding, spacing, alignItems, justifyContent, animationDuration, animationCurve, nativeStyle, onError } = props;
            tree.configure({ direction, padding, spacing, alignItems, justifyContent, animationDuration, animationCurve, nativeStyle }, onError);
            if (!disconnect || props.origin !== origin) {
                disconnect?.();
                origin = props.origin;
                disconnect = tree.connect(anchor.value, container.value, origin);
            }
        }
        onMounted(sync);
        onUpdated(sync);
        onBeforeUnmount(() => disconnect?.());
        return () => h('div', { ref: anchor }, [
            h('span', { ref: container, hidden: true, 'aria-hidden': 'true' }, slots.default?.()),
        ]);
    },
});

function component(type, props) {
    return defineComponent({
        inheritAttrs: false,
        props: { width: Number, height: Number, flex: Number, nativeStyle: Object, accessibility: Object, ...props },
        setup(props, { slots }) {
            const tree = inject(context, null);
            if (!tree) throw new TypeError('native-ui: missing NativeView');
            const key = tree.key();
            const element = ref(null);
            let unregister;
            function sync() {
                unregister = tree.register(element.value, { ...props, type, key });
            }
            onMounted(sync);
            onUpdated(sync);
            onBeforeUnmount(() => unregister?.());
            return () => h('span', { ref: element }, type === 'stack' || type === 'scroll' || type === 'text' ? slots.default?.() : null);
        },
    });
}

export const Stack = component('stack', layout);
export const Text = component('text', { weight: String });
export const Image = component('image', { src: String, label: String, radius: Number });
export const Button = component('button', { label: String, disabled: Boolean, onPress: Function, onLongPress: Function, onSwipe: Function, dragId: String, onDrop: Function });
export const Switch = component('switch', { label: String, disabled: Boolean, value: Boolean, onChange: Function });
export const TextInput = component('input', { label: String, value: String, placeholder: String, disabled: Boolean, onChange: Function });
export const ScrollView = component('scroll', { ...alignment, spacing: Number, padding: Number });
export const Slider = component('slider', { label: String, value: Number, disabled: Boolean, onChange: Function });
export const ProgressView = component('progress', { label: String, value: Number });
export const Picker = component('picker', { label: String, value: String, items: Array, disabled: Boolean, onChange: Function });
export const DatePicker = component('date', { label: String, value: String, disabled: Boolean, onChange: Function });
export const SegmentedControl = component('segments', { label: String, value: String, items: Array, disabled: Boolean, onChange: Function });
export const Stepper = component('stepper', { label: String, value: Number, min: Number, max: Number, step: Number, disabled: Boolean, onChange: Function });
export const SearchBar = component('search', { label: String, value: String, placeholder: String, disabled: Boolean, onChange: Function, onSubmit: Function });
export const Menu = component('menu', { label: String, items: Array, disabled: Boolean, onSelect: Function });
export const ContextMenu = component('contextMenu', { label: String, items: Array, disabled: Boolean, onSelect: Function, onPress: Function });
export const ActivityIndicator = component('activity', { label: String, animating: { type: Boolean, default: true } });
