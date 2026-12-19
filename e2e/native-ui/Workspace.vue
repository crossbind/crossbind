<script setup>
import { ref } from 'vue';
import { NativeView, Stack, Text, Image, Switch, Button } from '@crossbind/extension-native-ui/vue';

defineProps({ avatar: String, close: Function });
const shared = ref(false);
const count = ref(0);
function share(value) {
    shared.value = value;
    count.value = 0;
}
</script>

<template>
    <NativeView style="height: 380px" :padding="16" :spacing="12" @error="close">
        <Stack direction="horizontal" :spacing="12">
            <Image :src="avatar" :radius="14" />
            <Stack :spacing="3">
                <Text weight="bold">Workspace</Text>
                <Text>{{ shared ? 'Sharing enabled' : 'Private' }}</Text>
            </Stack>
        </Stack>
        <Switch label="Share updates" :value="shared" @change="share" />
        <Stack v-if="shared" :spacing="6">
            <Text>Updates sent: {{ count }}</Text>
            <Button label="Send update" @press="count++" />
        </Stack>
        <Button label="Done" @press="close" />
    </NativeView>
</template>
