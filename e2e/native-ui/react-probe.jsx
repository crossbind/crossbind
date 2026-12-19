import { StrictMode, createContext, memo, useContext, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { NativeView, Stack, Button, Text } from '@crossbind/extension-native-ui/react';
import { ScrollView, TextInput, Picker, DatePicker, Slider, ProgressView, SegmentedControl, Stepper, SearchBar, Menu, ContextMenu, ActivityIndicator } from '@crossbind/extension-native-ui/react';
export { showReact } from './react.jsx';

const Name = createContext('');
const Item = memo(function Item({ title }) {
    return <Text>{title}</Text>;
});

export function probe(element, report) {
    const root = createRoot(element);
    let change;
    function Items() {
        const name = useContext(Name);
        const [reverse, setReverse] = useState(false);
        useEffect(() => {
            report('mounted');
            return () => report('removed');
        }, []);
        const items = [<Item key="a" title="First" />, <Item key="b" title="Last" />];
        if (name === 'form') return <ScrollView height={180} alignItems="center" justifyContent="end"
            nativeStyle={{ backgroundColor: { light: '#ffffff', dark: '#102f2a' }, borderRadius: 12 }}>
            <TextInput nativeStyle={{ color: '#123456', fontSize: 18, fontWeight: 'semibold' }} label="Title" value="" width={144} height={48} onChange={report} />
            <Picker label="Priority" items={['Low', 'High']} value="Low" onChange={report} />
            <DatePicker label="Due" value="2028-02-29" onChange={report} />
            <Slider label="Level" flex={2} value={0.25} onChange={report} />
            <ProgressView label="Progress" value={0.25} />
            <Button label="Map" dragId="map" onPress={report} />
            <Button label="Save" accessibility={{ label: 'Save map', hint: 'Stores locally', selected: true, actions: [{ label: 'Archive', onPress: () => report('archived') }] }}
                onPress={report} onLongPress={() => report('held')} onSwipe={report} onDrop={report} />
            <SegmentedControl label="Show" items={['All', 'Saved']} value="All" onChange={report} />
            <Stepper label="Seats" value={2} min={0} max={6} step={2} onChange={report} />
            <SearchBar label="Query" value="" onChange={report} onSubmit={report} />
            <Menu label="Sort" items={['Nearest']} onSelect={report} />
            <ContextMenu label="Map" items={['Share']} onSelect={report} onPress={() => report('tap')} />
            <ActivityIndicator label="Waiting" />
        </ScrollView>;
        return <Stack>
            <Text>{name}</Text>
            {reverse ? items.reverse() : items}
            <Button label="Reverse" onPress={() => setReverse(value => !value)} />
        </Stack>;
    }
    function Example() {
        const [name, setName] = useState('Initial');
        useEffect(() => { change = setName; }, []);
        return <Name.Provider value={name}>
            <NativeView nativeStyle={{ opacity: 0.9 }} style={{ height: 240 }} animationDuration={160} animationCurve="spring" onError={error => report(error.message)}>
                {name === 'invalid' ? <div /> : <Items />}
            </NativeView>
        </Name.Provider>;
    }
    flushSync(() => root.render(<StrictMode><Example /></StrictMode>));
    return { change: name => flushSync(() => change(name)), close: () => root.unmount() };
}
