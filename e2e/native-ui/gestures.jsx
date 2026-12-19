/** @jsxImportSource @crossbind/extension-native-ui */
import { NativeView, Text, Button, renderer } from '@crossbind/extension-native-ui/page';

export async function showGestures(element, finish) {
    let count = 0;
    let selected = false;
    const report = message => handle.render(screen(++count + ' ' + message));
    function screen(message) {
        return <NativeView padding={12} spacing={8} animationDuration={300} animationCurve="spring">
            <Text nativeStyle={{ fontSize: 19, fontWeight: 'semibold' }}>{message}</Text>
            <Button label="Hold or swipe" height={56} onPress={() => report('Tapped')}
                onLongPress={() => report('Held')} onSwipe={direction => report('Swiped ' + direction)} />
            <Button label="Trail map" height={54} dragId="Map" onPress={() => {
                selected = !selected;
                return report(selected ? 'Selected map' : 'Selection cleared');
            }} />
            <Button label="Saved trips" height={selected ? 68 : 54} onDrop={id => report('Dropped ' + id)}
                onPress={() => {
                    if (!selected) return report('Choose map first');
                    selected = false;
                    return report('Saved map');
                }} />
            <Button label="Done" onPress={() => {
                handle.dispose();
                finish('Gestures closed');
            }} />
        </NativeView>;
    }
    const handle = await renderer.mount(element, screen('Drag the map or tap to select'));
}
