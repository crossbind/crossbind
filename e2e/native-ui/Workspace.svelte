<script>
    import { NativeView, Stack, Text, Image, Switch, Button } from '@crossbind/extension-native-ui/svelte';

    let { avatar, close } = $props();
    let shared = $state(false);
    let count = $state(0);
    function share(value) {
        shared = value;
        count = 0;
    }
</script>

<NativeView style="height: 380px" padding={16} spacing={12} onError={close}>
    <Stack direction="horizontal" spacing={12}>
        <Image src={avatar} radius={14} />
        <Stack spacing={3}>
            <Text weight="bold">Workspace</Text>
            <Text>{shared ? 'Sharing enabled' : 'Private'}</Text>
        </Stack>
    </Stack>
    <Switch label="Share updates" value={shared} onChange={share} />
    {#if shared}
        <Stack spacing={6}>
            <Text>Updates sent: {count}</Text>
            <Button label="Send update" onPress={() => count++} />
        </Stack>
    {/if}
    <Button label="Done" onPress={close} />
</NativeView>
