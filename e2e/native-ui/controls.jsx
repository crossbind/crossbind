/** @jsxImportSource @crossbind/extension-native-ui */
import {
    NativeView, ScrollView, Text, TextInput, Slider, ProgressView, Picker, DatePicker, Button, renderer,
} from '@crossbind/extension-native-ui/page';

export async function showControls(element, finish) {
    const state = { title: '', fraction: 0.25, priority: 'Normal', due: '2028-02-28' };
    const change = key => value => {
        state[key] = value;
        return handle.render(form());
    };
    function form() {
        const percent = Math.round(state.fraction * 100);
        return <NativeView>
            <ScrollView height={360} spacing={10} padding={12}>
                <TextInput label="Task title" placeholder="Task title" value={state.title} onChange={change('title')} />
                <Text>Task: {state.title || 'Untitled'}</Text>
                <Slider label="Completion" value={state.fraction} onChange={change('fraction')} />
                <ProgressView label="Task progress" value={state.fraction} />
                <Text>Completed {percent}%</Text>
                <Picker label="Priority" items={['Low', 'Normal', 'High']} value={state.priority} onChange={change('priority')} />
                <Text>Priority: {state.priority}</Text>
                <DatePicker label="Due date" value={state.due} onChange={change('due')} />
                <Text>Due: {state.due}</Text>
                <Button label="Complete task" onPress={() => change('fraction')(1)} />
                <Button label="Save task" disabled={!state.title.trim()} onPress={() => {
                    handle.dispose();
                    finish('Saved ' + state.title + ' ' + state.priority + ' ' + percent + '% ' + state.due);
                }} />
                <Button label="Cancel" onPress={() => { handle.dispose(); finish('Cancelled'); }} />
            </ScrollView>
        </NativeView>;
    }
    const handle = await renderer.mount(element, form());
}
