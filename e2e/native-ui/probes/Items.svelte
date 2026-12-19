<script>
    import { NativeView, Stack, Text, Button } from '@crossbind/extension-native-ui/svelte';
    import { ScrollView, TextInput, Picker, DatePicker, Slider, ProgressView, SegmentedControl, Stepper, SearchBar, Menu, ContextMenu, ActivityIndicator } from '@crossbind/extension-native-ui/svelte';

    let { report } = $props();
    let title = $state('Initial');
    let rows = $state(['First', 'Last']);
    let press = $state(() => report('old'));
    export function change(name, message) {
        title = name;
        press = () => {
            report(message);
            rows.reverse();
        };
    }
</script>

<NativeView nativeStyle={{ opacity: 0.9 }} style="height: 240px" animationDuration={160} animationCurve="spring" onError={error => report(error.message)}>
    {#if title === 'invalid'}
        <div></div>
    {:else if title === 'form'}
        <ScrollView height={180} alignItems="center" justifyContent="end"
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
        </ScrollView>
    {:else}
        <Stack>
            <Text>{title}</Text>
            {#each rows as item (item)}
                <Text>{item}</Text>
            {/each}
            <Button label="Reverse" onPress={press} />
        </Stack>
    {/if}
</NativeView>
