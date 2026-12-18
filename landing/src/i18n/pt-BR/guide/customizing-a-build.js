// The guide's "Customizing a build" page (src/guide/pages/customizing-a-build.js) in Brazilian Portuguese, keyed by its English.
export default {
    'Customizing a build': 'Personalizando uma compilação',
    'Start with one command, then move repeatable choices into the project.':
        'Comece com um comando e depois leve para o projeto as escolhas que se repetem.',
    'Start with one command, then move repeatable choices into the project. Look at the [configuration reference](/reference/config/crossbind-config/) for the complete set of settings.':
        'Comece com um comando e depois leve para o projeto as escolhas que se repetem. Consulte a [referência de configuração](/reference/config/crossbind-config/) para o conjunto completo de configurações.',
    'Select one build': 'Selecionar uma compilação',
    'For a setting that varies with the target, write a function. Return the whole list for that target. A compiler can reuse an object across outputs, so select by platform or build type in `compileFlags`.':
        'Para uma configuração que varia com o alvo, escreva uma função. Retorne a lista inteira para esse alvo. Um compilador pode reutilizar um objeto entre saídas, então selecione por plataforma ou por tipo de compilação em `compileFlags`.',
    'Choose dependencies': 'Escolher dependências',
    'Install a library with `crossbind add`. To choose a dependency per platform, make `extensions` a function of `{ platform }`. Use `without` to leave out a named extension brought in by another package.':
        'Instale uma biblioteca com `crossbind add`. Para escolher uma dependência por plataforma, transforme `extensions` em uma função de `{ platform }`. Use `without` para deixar de fora uma extensão nomeada que outro pacote traz.',
    'Change a recipe': 'Alterar uma receita',
    'Set [overrides](/reference/config/overrides/) to patch one library in this project. Rebuild after changing the recipe. Use `crossbind clean-deps` to discard locally rebuilt dependencies when you return to the published archives.':
        'Defina [substituições](/reference/config/overrides/) para aplicar um patch a uma biblioteca neste projeto. Recompile depois de alterar a receita. Use `crossbind clean-deps` para descartar as dependências recompiladas localmente quando voltar às bibliotecas estáticas publicadas.',
    'Keep the settings separate': 'Manter as configurações separadas',
    'Use `outDir` for files and `output` for the kind of build. Put C++ options on [cpp()](/reference/extension-options/cpp/), bundler arguments after `--` and runtime options in [initNative](/reference/js/init-native/).':
        'Use `outDir` para os arquivos e `output` para o tipo de compilação. Coloque as opções de C++ em [cpp()](/reference/extension-options/cpp/), os argumentos do bundler depois de `--` e as opções de execução em [initNative](/reference/js/init-native/).',
};
