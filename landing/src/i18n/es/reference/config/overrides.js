// The reference's "Override points" page (src/reference/pages/config/overrides.js) in Spanish, keyed by its English.
export default {
    'Changing a build': 'Cambiar una compilación',
    'Use a command option for a single build, a project setting for a repeatable choice and a library override for a dependency.':
        'Usa una opción del comando para una sola compilación, un ajuste del proyecto para una decisión que se repite y una sobrescritura de biblioteca para una dependencia.',
    'Select targets': 'Seleccionar destinos',
    'Measure performance with `-b release`. Debug builds use `-O0` and skip optimization. Explicit selections must have a job to run. A default list can cover several platforms and outputs. See [configuration](/reference/config/crossbind-config/#target).':
        'Mide el rendimiento con `-b release`. Las compilaciones de depuración usan `-O0` y omiten la optimización. Una selección explícita debe tener un trabajo que ejecutar. Una lista predeterminada puede abarcar varias plataformas y salidas. Consulta la [configuración](/reference/config/crossbind-config/#target).',
    'Choose flags per target': 'Elegir flags por destino',
    'Change a dependency': 'Cambiar una dependencia',
    'Each key of `overrides` names an extension. Write the field directly under that key, even for a [recipe](/reference/config/crossbind-build/) field. A function receives the original value in `own` together with the recipe context.':
        'Cada clave de `overrides` nombra una extensión. Escribe el campo directamente bajo esa clave, incluso si es un campo de la [receta](/reference/config/crossbind-build/). Una función recibe el valor original en `own` junto con el contexto de la receta.',
    'Changing a recipe, version, native folder, archive type or dependencies requests a source build. Relative override paths start in the project. Relative paths from the original recipe stay relative to its package.':
        'Cambiar la receta, la versión, la carpeta nativa, el tipo de biblioteca estática o las dependencias solicita una compilación desde el código fuente. Las rutas relativas de una sobrescritura empiezan en el proyecto. Las rutas relativas de la receta original siguen siendo relativas a su paquete.',
    Defaults: 'Valores predeterminados',
    'Omit a setting to keep the extension’s default. In a function setting, return `null` to leave the target unchanged. Use [crossbind config](/reference/cli/config/) to set the runner for this machine.':
        'Omite un ajuste para conservar el valor predeterminado de la extensión. En un ajuste de función, devuelve `null` para dejar el destino sin cambios. Usa [crossbind config](/reference/cli/config/) para definir el ejecutor de este equipo.',
    Source: 'Código fuente',
};
