// The cloud image builder and its test use the compiler's resolved inputs,
// without exposing its graph or toolchain internals to a deployed package.
import { getDockerImage } from '../src/utils/pullDockerImage.js';
import { toolRef } from '../src/utils/toolImages.js';
import languageApi from '../src/utils/languageApi.js';

export function connectLanguage(language) {
    language.connect(languageApi({ config: () => ({}) }));
}

export function compilerImages(language, tool) {
    connectLanguage(language);
    return (role, platform) => ({ base: getDockerImage(role, platform), tool: toolRef(tool(role)) });
}

export async function compilerInputs(dir) {
    const { default: loadConfig } = await import('../src/config/loadConfig.js');
    const { packages, extensions } = await loadConfig(dir);
    return { packages, languages: extensions.filter(item => item.language).map(item => item.name) };
}
