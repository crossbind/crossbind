import { useState } from 'react';
import { Button, Image, NativeView, Stack, Switch, Text } from '@crossbind/extension-native-ui/react';
import { SegmentedControl, Stepper, SearchBar, Menu, ContextMenu, ActivityIndicator } from '@crossbind/extension-native-ui/react';
import { ScrollView, TextInput, ProgressView, Slider, DatePicker, Picker } from '@crossbind/extension-native-ui/react';

export function CheckReact() {
    const [value, setValue] = useState(false);
    return <NativeView className="card" nativeStyle={{ shadow: 2, opacity: 0.8 }} style={{ height: 300 }} padding={16} animationDuration={180} animationCurve="spring">
        <Stack direction="horizontal" spacing={8} alignItems="center" justifyContent="space-between">
            <Image src="/icon.png" radius={16} />
            <Text nativeStyle={{ fontSize: 16, color: '#abcdef' }} weight="bold" flex={2}>Profile</Text>
        </Stack>
        <Switch label="Share" value={value} onChange={setValue} />
        {value && <Text>Shared</Text>}
        <Button label="Reset" accessibility={{ hint: 'Clears selection', selected: value }} dragId="reset" onDrop={id => id.trim()} onSwipe={direction => direction.toUpperCase()} disabled={!value} onPress={() => setValue(false)} />
        <ScrollView height={200}>
            <TextInput label="Name" value="" onChange={name => name.trim()} />
            <Slider label="Volume" value={1} onChange={level => level.toFixed(1)} />
            <ProgressView label="Progress" value={1} />
            <Picker label="Group" items={['Team']} value="Team" onChange={group => group.trim()} />
            <DatePicker label="Date" value="2026-12-13" onChange={date => date.trim()} />
            <SegmentedControl label="Filter" items={['All', 'New']} value="All" onChange={filter => filter.trim()} />
            <Stepper label="Seats" value={4} min={2} step={2} onChange={count => count.toFixed()} />
            <SearchBar label="Search" value="" onSubmit={query => query.trim()} onChange={query => query.trim()} />
            <Menu label="Menu" items={['New']} onSelect={item => item.trim()} />
            <ContextMenu label="More" items={['Save']} onPress={() => {}} onSelect={item => item.trim()} />
            <ActivityIndicator label="Busy" animating />
        </ScrollView>
    </NativeView>;
}

// @ts-expect-error the native switch takes a boolean
const invalid = <Switch label="Share" value="true" onChange={() => {}} />;
void invalid;
