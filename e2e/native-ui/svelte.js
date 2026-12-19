import { mount, unmount } from 'svelte';
import Workspace from './Workspace.svelte';

export function showSvelte(element, avatar, finish) {
    async function close(error) {
        await unmount(app);
        finish(error);
    }
    const app = mount(Workspace, { target: element, props: { avatar, close } });
}
