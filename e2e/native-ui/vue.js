import { createApp } from 'vue';
import Workspace from './Workspace.vue';

export function showVue(element, avatar, finish) {
    function close(error) {
        app.unmount();
        finish(error);
    }
    const app = createApp(Workspace, { avatar, close });
    app.mount(element);
}
