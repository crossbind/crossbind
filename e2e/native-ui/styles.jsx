/** @jsxImportSource @crossbind/extension-native-ui */
import { NativeView, Stack, Text, Button, renderer } from '@crossbind/extension-native-ui/page';

const ink = { light: '#102f2a', dark: '#f4fff9' };
const accent = { light: '#146047', dark: '#98e7c5' };
const paper = { light: '#ffffff', dark: '#1a3730' };
const panel = {
    backgroundColor: paper, borderRadius: 20, shadow: 5,
    border: { width: 2, color: { light: '#9dc7b5', dark: '#427665' } },
};

export async function showStyles(element, finish) {
    let styled = true;
    function screen() {
        return <NativeView padding={18} spacing={16}
            nativeStyle={{ backgroundColor: { light: '#e9f3ed', dark: '#0c211c' }, borderRadius: 20 }}>
            <Stack padding={styled ? 20 : 8} spacing={10} nativeStyle={styled ? panel : undefined}>
                <Text nativeStyle={styled ? { color: accent, fontSize: 13, fontWeight: 700 } : undefined}>TRAIL NOTES</Text>
                <Text nativeStyle={styled ? { color: ink, fontSize: 28, fontWeight: 'bold' } : undefined}>Cedar Ridge</Text>
                <Text nativeStyle={styled ? { color: ink, fontSize: 16, opacity: 0.76 } : undefined}>6.4 km · Moderate</Text>
            </Stack>
            <Button height={52} label={styled ? 'Remove styles' : 'Restore styles'}
                nativeStyle={styled ? { backgroundColor: accent, borderRadius: 14, color: paper, fontSize: 17, fontWeight: 'semibold' } : undefined}
                onPress={() => { styled = !styled; return handle.render(screen()); }} />
            <Button label="Done" nativeStyle={{ color: accent }} onPress={() => {
                handle.dispose();
                finish('Styles closed');
            }} />
        </NativeView>;
    }
    const handle = await renderer.mount(element, screen());
}
