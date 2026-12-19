/** @jsxImportSource @crossbind/extension-native-ui */
import { NativeView, Stack, Button, renderer } from '@crossbind/extension-native-ui/page';

export async function showLayout(element, finish) {
    let expanded = false;
    function toggle() {
        expanded = !expanded;
        return handle.render(screen());
    }
    function screen() {
        return <NativeView animationDuration={320} animationCurve="spring" padding={12} spacing={12}>
            <Stack direction="horizontal" height={64} alignItems="center" spacing={12}>
                <Button label="First" flex={expanded ? 2 : 1} height={48} onPress={toggle} />
                <Button label="Second" flex={expanded ? 1 : 2} height={48} onPress={toggle} />
            </Stack>
            <Stack direction="horizontal" height={92} spacing={8}
                alignItems={expanded ? 'end' : 'start'} justifyContent={expanded ? 'space-between' : 'start'}>
                <Button label="Left" width={88} height={48} onPress={toggle} />
                <Button label="Right" width={88} height={48} onPress={toggle} />
            </Stack>
            <Button label={expanded ? 'Restore layout' : 'Change layout'} height={48} onPress={toggle} />
            <Stack flex={1} alignItems="end" justifyContent="end">
                <Button label="Done" width={100} height={48} onPress={() => {
                    handle.dispose();
                    finish('Layout closed');
                }} />
            </Stack>
        </NativeView>;
    }
    const handle = await renderer.mount(element, screen());
}
