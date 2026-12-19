/** @jsxImportSource @crossbind/extension-native-ui */
import { NativeView, Text, Button, renderer } from '@crossbind/extension-native-ui/page';

export async function showAccessibility(element, finish) {
    let saved = false;
    const show = message => handle.render(screen(message));
    function screen(message) {
        const save = () => {
            saved = true;
            return show('Action complete');
        };
        return <NativeView padding={12} spacing={10}>
            <Text nativeStyle={{ fontSize: 20, fontWeight: 'bold' }}
                accessibility={{ role: 'heading', label: 'Trail heading', focus: !saved }}>Trail access</Text>
            <Text accessibility={{ focus: saved }}>{message}</Text>
            <Button label="Map" onPress={() => show('Map opened')}
                accessibility={saved ? undefined : {
                    label: 'Trail map', hint: 'Opens the map', selected: true,
                    actions: [{ label: 'Save trail', onPress: save }],
                }} />
            <Button label={saved ? 'Restore actions' : 'Run action'} onPress={async () => {
                if (saved) {
                    saved = false;
                    return show('Restored');
                }
                // Invoke the action on the actual platform control, not a synthetic JS event.
                await globalThis.Crossbind.app('a11yprobe.check', {}).catch(error => show(error.message));
            }} />
            <Button label="Done" onPress={() => {
                handle.dispose();
                finish('Accessibility closed');
            }} />
        </NativeView>;
    }
    const handle = await renderer.mount(element, screen('Ready for action'));
}
