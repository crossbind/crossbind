// The guide's "Customizing a build" page (src/guide/pages/customizing-a-build.js) in Spanish, keyed by its English.
export default {
    'Customizing a build': 'Personalizar una compilación',
    'Start with one command, then move repeatable choices into the project.':
        'Empieza con un comando y después lleva al proyecto las decisiones que se repiten.',
    'Start with one command, then move repeatable choices into the project. Look at the [configuration reference](/reference/config/crossbind-config/) for the complete set of settings.':
        'Empieza con un comando y después lleva al proyecto las decisiones que se repiten. Consulta la [referencia de configuración](/reference/config/crossbind-config/) para ver todos los ajustes.',
    'Select one build': 'Seleccionar una compilación',
    'For a setting that varies with the target, write a function. Return the whole list for that target. A compiler can reuse an object across outputs, so select by platform or build type in `compileFlags`.':
        'Para un ajuste que varía según el destino, escribe una función. Devuelve la lista completa para ese destino. Un compilador puede reutilizar un objeto entre salidas, así que en `compileFlags` selecciona por plataforma o por tipo de compilación.',
    'Choose dependencies': 'Elegir dependencias',
    'Install a library with `crossbind add`. To choose a dependency per platform, make `extensions` a function of `{ platform }`. Use `without` to leave out a named extension brought in by another package.':
        'Instala una biblioteca con `crossbind add`. Para elegir una dependencia por plataforma, convierte `extensions` en una función de `{ platform }`. Usa `without` para omitir una extensión por nombre que trae otro paquete.',
    'Change a recipe': 'Cambiar una receta',
    'Set [overrides](/reference/config/overrides/) to patch one library in this project. Rebuild after changing the recipe. Use `crossbind clean-deps` to discard locally rebuilt dependencies when you return to the published archives.':
        'Define [sobrescrituras](/reference/config/overrides/) para parchear una biblioteca en este proyecto. Vuelve a compilar después de cambiar la receta. Usa `crossbind clean-deps` para descartar las dependencias recompiladas localmente cuando vuelvas a las bibliotecas estáticas publicadas.',
    'Keep the settings separate': 'Mantener los ajustes separados',
    'Use `outDir` for files and `output` for the kind of build. Put C++ options on [cpp()](/reference/extension-options/cpp/), bundler arguments after `--` and runtime options in [initNative](/reference/js/init-native/).':
        'Usa `outDir` para los archivos y `output` para el tipo de compilación. Pon las opciones de C++ en [cpp()](/reference/extension-options/cpp/), los argumentos del empaquetador después de `--` y las opciones de ejecución en [initNative](/reference/js/init-native/).',
};
