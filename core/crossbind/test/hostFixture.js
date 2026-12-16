// Unit tests call individual host functions outside a command. Use the same
// compiler services as the driver, with each test's current project and tools.
import { vi } from 'vitest';

vi.mock('../../../extensions/app/src/utils/session.js', async original => {
    const { default: state } = await import('../src/state/index.js');
    const { nativeHost } = await import('../src/build/host.js');
    const { hostProject } = await import('../src/utils/appProject.js');
    return {
        ...await original(),
        appConfig: () => state.config,
        host() {
            const config = { paths: {}, ...state.config };
            return { ...hostProject(config), ...nativeHost(config) };
        },
    };
});
