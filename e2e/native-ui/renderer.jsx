/** @jsxImportSource @crossbind/extension-native-ui */
import { NativeView, Stack, Image, Text, Switch, Button, renderer } from '@crossbind/extension-native-ui/page';

function Summary({ avatar, enabled }) {
    return <Stack direction="horizontal" spacing={12}>
        <Image src={avatar} radius={enabled ? 24 : 14} />
        <Stack spacing={3}>
            <Text weight="bold">Workspace</Text>
            <Text>{enabled ? 'Sharing enabled' : 'Private'}</Text>
        </Stack>
    </Stack>;
}

export async function showRenderer(element, avatar, close) {
    let enabled = false;
    let reversed = false;
    let handle;
    function redraw() {
        return handle.render(tree());
    }
    function tree() {
        const controls = [
            <Button key="sort" label={reversed ? 'Restore order' : 'Reverse order'} onPress={() => {
                reversed = !reversed;
                return redraw();
            }} />,
            <Button key="done" label="Done" onPress={() => {
                handle.dispose();
                close(enabled);
            }} />,
        ];
        return <NativeView padding={16} spacing={enabled ? 12 : 8}>
            <Summary key="info" avatar={avatar} enabled={enabled} />
            <Switch key="sharing" label="Share updates" value={enabled} onChange={value => {
                enabled = value;
                return redraw();
            }} />
            <Text key="detail" weight={enabled ? 'bold' : 'regular'}>
                {enabled ? 'Everyone in the workspace can read updates.' : 'Only you can read updates.'}
            </Text>
            <Stack key="buttons" spacing={8}>{reversed ? controls.reverse() : controls}</Stack>
        </NativeView>;
    }
    handle = await renderer.mount(element, tree());
}
