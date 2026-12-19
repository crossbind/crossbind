import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { NativeView, Stack, Image, Text, Button, Switch } from '@crossbind/extension-native-ui/react';

function Counter() {
    const [count, setCount] = useState(0);
    return <Stack spacing={6}>
        <Text>Updates sent: {count}</Text>
        <Button label="Send update" onPress={() => setCount(value => value + 1)} />
    </Stack>;
}

function Workspace({ avatar, close, onError, track }) {
    const [shared, setShared] = useState(false);
    useEffect(() => {
        track(1);
        return () => track(-1);
    }, [track]);
    return <NativeView style={{ height: 380 }} padding={16} spacing={12} onError={onError}>
        <Stack direction="horizontal" spacing={12}>
            <Image src={avatar} radius={14} />
            <Stack spacing={3}>
                <Text weight="bold">Workspace</Text>
                <Text>{shared ? 'Sharing enabled' : 'Private'}</Text>
            </Stack>
        </Stack>
        <Switch label="Share updates" value={shared} onChange={setShared} />
        {shared && <Counter />}
        <Button label="Done" onPress={close} />
    </NativeView>;
}

export function showReact(element, avatar, finish) {
    const root = createRoot(element);
    let effects = 0;
    function track(delta) { effects += delta; }
    function close(reason) {
        root.unmount();
        finish(reason ?? (effects ? new Error('React effect still active') : undefined));
    }
    root.render(<StrictMode><Workspace avatar={avatar} track={track} close={close} onError={close} /></StrictMode>);
}
