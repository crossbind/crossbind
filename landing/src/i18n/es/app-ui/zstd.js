// The zstd demo apps (src/apps/zstd.jsx) in Spanish, keyed by the English.
export default {
    file: 'archivo',
    directory: 'directorio',
    symlink: 'enlace simbólico',
    hardlink: 'enlace duro',
    other: 'otro',
    'Per-record compressed sizes': 'Tamaños comprimidos por registro',
    'The first {count} held-out records: raw size (outline), zstd alone (grey), zstd with the dictionary (green).':
        'Los primeros {count} registros reservados: tamaño sin comprimir (contorno), zstd solo (gris), zstd con el diccionario (verde).',
    'A single JSON record barely compresses: there is too little of it to learn from. Train a dictionary on a thousand records and every new record compresses about four times further. The training runs here, in this tab; none of the JavaScript zstd packages we checked can train one.':
        'Un solo registro JSON apenas se comprime: hay demasiado poco de lo que aprender. Entrena un diccionario con mil registros y cada registro nuevo se comprime unas cuatro veces más. El entrenamiento se ejecuta aquí, en esta pestaña; ninguno de los paquetes zstd de JavaScript que comprobamos puede entrenar uno.',
    'TRAIN ON': 'ENTRENAR CON',
    DICTIONARY: 'DICCIONARIO',
    LEVEL: 'NIVEL',
    'Drop the content size and dictionary ID from each frame':
        'Quitar de cada trama el tamaño del contenido y el ID del diccionario',
    'Train and compress': 'Entrenar y comprimir',
    "The records look like a public API's user objects and are generated in the module, so the numbers are the same on every machine.":
        'Los registros se parecen a los objetos de usuario de una API pública y se generan en el módulo, así que las cifras son las mismas en cualquier equipo.',
    'smaller, with the dictionary': 'más pequeño, con el diccionario',
    'smaller, zstd alone': 'más pequeño, zstd solo',
    '{count} record, raw': '{count} registro, sin comprimir',
    '{count} records, raw': '{count} registros, sin comprimir',
    'zstd, one frame per record': 'zstd, una trama por registro',
    'zstd + the {size}-byte dictionary': 'zstd + el diccionario de {size} bytes',
    'WHAT THE TRAINER KEPT': 'LO QUE CONSERVÓ EL ENTRENAMIENTO',
    'Download the .zdict': 'Descargar el .zdict',
    'Works with `zstd -D` and every zstd binding.': 'Funciona con `zstd -D` y con cualquier binding de zstd.',
    'dictionary ID {id}': 'ID del diccionario {id}',
    'trained in {ms} ms': 'entrenado en {ms} ms',
    'every record decoded back byte for byte': 'cada registro decodificado de nuevo byte a byte',
    'ROUND TRIP FAILED': 'FALLÓ LA IDA Y VUELTA',
    'Train a dictionary to compare zstd with and without it, record by record.':
        'Entrena un diccionario para comparar zstd con y sin él, registro a registro.',
    'Version two of a 1 MB dataset changes a few numbers and adds twenty records. zstd compresses it with version one as its dictionary, and the page wraps the result in RFC 9842 dcz framing: the Compression Dictionary Transport format Chrome decodes natively over HTTP.':
        'La versión dos de un conjunto de datos de 1 MB cambia algunos números y añade veinte registros. zstd la comprime con la versión uno como diccionario, y la página envuelve el resultado en el formato dcz de RFC 9842: el formato Compression Dictionary Transport que Chrome decodifica de forma nativa sobre HTTP.',
    '{value} (fast)': '{value} (rápido)',
    '{value} (smallest)': '{value} (el más pequeño)',
    'Long-distance matching': 'Coincidencias de larga distancia',
    'Build the update': 'Crear la actualización',
    'Both versions are generated in the module: v1 is 2,000 records, and v2 raises every fiftieth follower count and appends 20 records.':
        'Ambas versiones se generan en el módulo: v1 tiene 2000 registros, y v2 aumenta uno de cada cincuenta recuentos de seguidores y añade 20 registros.',
    'to ship {size} B of v2': 'para enviar {size} B de v2',
    'smaller than zstd alone': 'más pequeño que zstd solo',
    "v2 with this browser's gzip": 'v2 con el gzip de este navegador',
    'v2 with zstd -{level}': 'v2 con zstd -{level}',
    'v2 with zstd -{level}, v1 as the dictionary': 'v2 con zstd -{level}, v1 como diccionario',
    'dcz = 40-byte header (v1 sha-256 {sha}…) + {size}-byte zstd frame':
        'dcz = encabezado de 40 bytes (sha-256 de v1 {sha}…) + trama zstd de {size} bytes',
    'decoded back to v2 byte for byte': 'decodificado de nuevo a v2 byte a byte',
    'VERIFY FAILED': 'FALLÓ LA VERIFICACIÓN',
    'Build the update to compare gzip, zstd, and zstd with the previous version as its dictionary.':
        'Crea la actualización para comparar gzip, zstd y zstd con la versión anterior como diccionario.',
    'Open a Linux package, a backup or a dataset archive and list what is inside. zstd streams the file in 128 KB steps while the tar headers are read as they pass, so nothing is unpacked, and windows up to 1 GiB decode, far past the 32 MB that fzstd, the popular pure-JavaScript decoder, supports.':
        'Abre un paquete de Linux, una copia de seguridad o el archivo de un conjunto de datos y enumera lo que contiene. zstd procesa el archivo por flujos en pasos de 128 KB mientras los encabezados tar se leen a su paso, así que no se desempaqueta nada, y se decodifican ventanas de hasta 1 GiB, muy por encima de los 32 MB que admite fzstd, el popular decodificador escrito solo en JavaScript.',
    'Open your own .zst': 'Abrir tu propio .zst',
    "The sample is a three-file .tar.zst the module writes itself. Your own file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded.":
        'El ejemplo es un .tar.zst de tres archivos que escribe el propio módulo. Tu propio archivo se queda en esta pestaña: se monta en el sistema de archivos en memoria del módulo y nunca se sube.',
    window: 'ventana',
    'not stored': 'no guardado',
    'content size': 'tamaño del contenido',
    checksum: 'suma de comprobación',
    plain: 'simple',
    'files inside': 'archivos dentro',
    'not a tar archive': 'no es un archivo tar',
    'Show the first 2 KB': 'Mostrar los primeros 2 KB',
    'FIRST 2 KB OF {name}': 'PRIMEROS 2 KB DE {name}',
    'FIRST 2 KB': 'PRIMEROS 2 KB',
    '{size} B decoded in a stream': '{size} B decodificados por flujos',
    'Open the sample, or a .zst or .tar.zst of your own, to see its frame header and what is inside.':
        'Abre el ejemplo, o un .zst o .tar.zst propio, para ver el encabezado de su trama y lo que contiene.',
};
