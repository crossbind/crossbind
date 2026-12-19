<script setup>
import { ref, shallowRef } from 'vue';
import { NativeView, Stack, Text, Button } from '@crossbind/extension-native-ui/vue';
import { ScrollView, TextInput, Picker, DatePicker, Slider, ProgressView, SegmentedControl, Stepper, SearchBar, Menu, ContextMenu, ActivityIndicator } from '@crossbind/extension-native-ui/vue';

const props = defineProps({ report: Function });
const title = ref('Initial');
const rows = ref(['First', 'Last']);
const press = shallowRef(() => props.report('old'));
function change(name, message) {
    title.value = name;
    press.value = () => {
        props.report(message);
        rows.value.reverse();
    };
}
defineExpose({ change });
</script>

<template>
    <NativeView :native-style="{ opacity: 0.9 }" style="height: 240px" :animation-duration="160" animation-curve="spring" @error="error => report(error.message)">
        <div v-if="title === 'invalid'"></div>
        <ScrollView v-else-if="title === 'form'" :height="180" align-items="center" justify-content="end"
            :native-style="{ backgroundColor: { light: '#ffffff', dark: '#102f2a' }, borderRadius: 12 }">
            <TextInput :native-style="{ color: '#123456', fontSize: 18, fontWeight: 'semibold' }" label="Title" value="" :width="144" :height="48" @change="report" />
            <Picker label="Priority" :items="['Low', 'High']" value="Low" @change="report" />
            <DatePicker label="Due" value="2028-02-29" @change="report" />
            <Slider label="Level" :flex="2" :value="0.25" @change="report" />
            <ProgressView label="Progress" :value="0.25" />
            <Button label="Map" drag-id="map" @press="report" />
            <Button label="Save" :accessibility="{ label: 'Save map', hint: 'Stores locally', selected: true, actions: [{ label: 'Archive', onPress: () => report('archived') }] }"
                @press="report" @long-press="report('held')" @swipe="report" @drop="report" />
            <SegmentedControl label="Show" :items="['All', 'Saved']" value="All" @change="report" />
            <Stepper label="Seats" :value="2" :min="0" :max="6" :step="2" @change="report" />
            <SearchBar label="Query" value="" @change="report" @submit="report" />
            <Menu label="Sort" :items="['Nearest']" @select="report" />
            <ContextMenu label="Map" :items="['Share']" @select="report" @press="report('tap')" />
            <ActivityIndicator label="Waiting" />
        </ScrollView>
        <Stack v-else>
            <Text>{{ title }}</Text>
            <Text v-for="item in rows" :key="item">{{ item }}</Text>
            <Button label="Reverse" :onPress="press" />
        </Stack>
    </NativeView>
</template>
