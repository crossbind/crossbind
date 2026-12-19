/** @jsxImportSource @crossbind/extension-native-ui */
import {
    NativeView, Stack, Text, Button, SegmentedControl, Stepper, SearchBar, Menu, ContextMenu, ActivityIndicator, renderer,
} from '@crossbind/extension-native-ui/page';

export async function showWidgets(element, finish) {
    let query = '', filter = 'All', people = 2, loading = true;
    const show = message => handle.render(screen(message));
    function screen(message) {
        return <NativeView padding={8} spacing={5}>
            <SearchBar label="Trail search" placeholder="Find trails" value={query}
                onChange={text => { query = text; return show('Query ' + text); }}
                onSubmit={text => show('Submitted ' + text)} />
            <SegmentedControl label="Routes" items={['All', 'Saved']} value={filter}
                onChange={value => { filter = value; return show('Filter ' + value); }} />
            <Stepper label="People" min={2} max={6} step={2} value={people}
                onChange={value => { people = value; return show('People ' + value); }} />
            <Stack direction="horizontal" spacing={6}>
                <Menu label="Sort" flex={1} items={['Nearest', 'Shortest']} onSelect={item => show('Sort ' + item)} />
                <ContextMenu label="Trail" flex={1} items={['Bookmark', 'Share trail']}
                    onPress={() => show('Opened trail')} onSelect={item => show('Action ' + item)} />
            </Stack>
            <Stack direction="horizontal" spacing={8}>
                <ActivityIndicator label="Loading routes" animating={loading} width={32} height={32} />
                <Text flex={1}>{message}</Text>
            </Stack>
            <Stack direction="horizontal" spacing={6}>
                <Button label={loading ? 'Stop' : 'Start'} flex={1} onPress={() => {
                    loading = !loading;
                    return show(loading ? 'Loading' : 'Stopped');
                }} />
                <Button label="Done" flex={1} onPress={() => {
                    handle.dispose();
                    finish('Widgets closed');
                }} />
            </Stack>
        </NativeView>;
    }
    const handle = await renderer.mount(element, screen('Choose a route'));
}
