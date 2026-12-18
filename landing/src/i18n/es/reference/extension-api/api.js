// The reference's "The api and doctor" page (src/reference/pages/extension-api/api.js) in Spanish, keyed by its English.
export default {
    'Outputs and build services': 'Salidas y servicios de compilación',
    'An output declares how to make its files and what kind of file each one is.':
        'Una salida declara cómo crear sus archivos y qué tipo de archivo es cada uno.',
    'An output declares how to make its files and what kind of file each one is. An extension uses the services passed into its callbacks.':
        'Una salida declara cómo crear sus archivos y qué tipo de archivo es cada uno. Una extensión usa los servicios que se pasan a sus callbacks.',
    'Output callbacks': 'Callbacks de una salida',
    'The `outputs` map keys are the names selected by `-o`. An output that needs a web page sets `page: true`. The core asks the selected tool for the page before calling `assemble`. A development session serves the page separately.':
        'Las claves del mapa `outputs` son los nombres que selecciona `-o`. Una salida que necesita una página web define `page: true`. El núcleo pide la página a la herramienta seleccionada antes de llamar a `assemble`. Una sesión de desarrollo sirve la página por separado.',
    '`build` and `assemble` return a map from produced files to their publication names. A plain name copies files individually into the output directory. Use this for an editable project where Xcode or Gradle adds files. This mode cannot publish symbolic links.':
        '`build` y `assemble` devuelven un mapa de los archivos producidos a sus nombres de publicación. Un nombre simple copia los archivos uno por uno en el directorio de salida. Úsalo para un proyecto editable al que Xcode o Gradle añaden archivos. Este modo no puede publicar enlaces simbólicos.',
    'An object such as `{ name, form, arch }` publishes the item as a unit. It preserves symbolic links. An unrelated file in an existing directory prevents replacement. Choose this for a self-contained bundle such as a macOS app.':
        'Un objeto como `{ name, form, arch }` publica el elemento como una unidad. Conserva los enlaces simbólicos. Un archivo ajeno en un directorio existente impide reemplazarlo. Elige esta opción para un bundle autocontenido, como una app de macOS.',
    'The output’s `product` describes properties such as the app identity. The [publisher](/reference/extension-api/publishers/) receives shared properties once and platform-specific values on each file.':
        'El `product` de la salida describe propiedades como la identidad de la app. El [publicador](/reference/extension-api/publishers/) recibe las propiedades compartidas una vez y los valores propios de cada plataforma en cada archivo.',
    Diagnostics: 'Diagnóstico',
    'Use `crossbind doctor` to check the project. A custom command receives its declared arguments and options. Use the supplied `run` service for programs and `settings` for machine settings. Shared build utilities are available from [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies).':
        'Usa `crossbind doctor` para comprobar el proyecto. Un comando propio recibe sus argumentos y opciones declarados. Usa el servicio `run` que se proporciona para los programas y `settings` para los ajustes locales. Las utilidades de compilación compartidas están en [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies).',
};
