// The lerc demo apps (src/apps/lerc.jsx) in Spanish, keyed by the English.
export default {
    'Mountains, 30 m cells (15 km)': 'Montañas, celdas de 30 m (15 km)',
    'Lowland, 2 m cells (1 km)': 'Llanura, celdas de 2 m (1 km)',
    "LERC stores a raster so that no value moves by more than the error you choose. Here a 512 × 512 elevation model is encoded at six budgets, from lossless to 5 m, then every height is decoded and compared with the original. Esri's own lerc package on npm and loaders.gl only decode it; this is Esri's C++ library, compiled by crossbind, encoding in your tab.":
        'LERC guarda un ráster de modo que ningún valor se desplace más que el error que elijas. Aquí un modelo de elevación de 512 × 512 se codifica con seis márgenes, desde sin pérdida hasta 5 m, y después cada altura se decodifica y se compara con el original. El propio paquete lerc de Esri en npm y loaders.gl solo lo decodifican; esta es la biblioteca de C++ de Esri, compilada por crossbind, codificando en tu pestaña.',
    TERRAIN: 'TERRENO',
    'Compress at every budget': 'Comprimir con todos los márgenes',
    'PICK A BUDGET': 'ELIGE UN MARGEN',
    'float32, as stored in memory': 'float32, tal como se guarda en memoria',
    'gzip in this browser (lossless)': 'gzip en este navegador (sin pérdida)',
    'LERC within {budget}': 'LERC dentro de {budget}',
    'LERC, lossless': 'LERC, sin pérdida',
    'The terrain is generated in the module from integer noise, so the sizes are the same on every machine.':
        'El terreno se genera en el módulo a partir de ruido entero, así que los tamaños son los mismos en cualquier equipo.',
    'smaller, within {budget}': 'más pequeño, dentro de {budget}',
    'smaller, lossless': 'más pequeño, sin pérdida',
    'largest error, measured': 'error máximo, medido',
    'Original relief': 'Relieve original',
    'Relief after LERC, {budget}': 'Relieve tras LERC, {budget}',
    'Where heights moved': 'Dónde se desplazaron las alturas',
    'Where heights moved: clear is 0, full colour is {budget}':
        'Dónde se desplazaron las alturas: transparente es 0, color pleno es {budget}',
    'Nothing moved: every bit is back': 'Nada se desplazó: cada bit ha vuelto',
    'Showing the original': 'Mostrando el original',
    'Compare with the original': 'Comparar con el original',
    'Download the .lerc': 'Descargar el .lerc',
    'all {count} heights decoded and compared': 'las {count} alturas decodificadas y comparadas',
    'within the budget': 'dentro del margen',
    'OVER THE BUDGET': 'FUERA DEL MARGEN',
    'maxZError {value} in the blob': 'maxZError {value} en el blob',
    'encoded in {encode} ms, decoded in {decode} ms': 'codificado en {encode} ms, decodificado en {decode} ms',
    'Compress the terrain to see how size and error trade off, budget by budget.':
        'Comprime el terreno para ver cómo se compensan el tamaño y el error, margen a margen.',
    'none: lossless': 'ninguno: sin pérdida',
    '0.5: exact for integers': '0,5: exacto para enteros',
    'ArcGIS elevation services send each tile as a LERC blob. Open one to read its header without decoding: size, data type, bands, how many pixels hold a value, the value range and the error it was stored with. Then decode a band and draw it. Legacy Lerc1 tiles, the kind ArcGIS Terrain 3D serves, open too.':
        'Los servicios de elevación de ArcGIS envían cada tesela como un blob LERC. Abre uno para leer su encabezado sin decodificarlo: tamaño, tipo de datos, bandas, cuántos píxeles tienen un valor, el rango de valores y el error con el que se guardó. Después decodifica una banda y dibújala. Las teselas Lerc1 heredadas, las que sirve ArcGIS Terrain 3D, también se abren.',
    'Open your own .lerc': 'Abrir tu propio .lerc',
    "The sample is written by the module: the lowland from the first app as an island, the sea below 56 m left out through LERC's validity mask. Your own file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded.":
        'El ejemplo lo escribe el módulo: la llanura de la primera app como una isla, con el mar por debajo de 56 m excluido mediante la máscara de validez de LERC. Tu propio archivo se queda en esta pestaña: se monta en el sistema de archivos en memoria del módulo y nunca se sube.',
    BAND: 'BANDA',
    codec: 'códec',
    '{count} value per pixel': '{count} valor por píxel',
    '{count} values per pixel': '{count} valores por píxel',
    pixels: 'píxeles',
    '{count} band': '{count} banda',
    '{count} bands': '{count} bandas',
    'of pixels hold a value': 'de los píxeles tienen un valor',
    'error it was stored with': 'error con el que se guardó',
    'Band {band}: dark at {low}, light at {high}': 'Banda {band}: oscuro en {low}, claro en {high}',
    'hatched where there is no value': 'rayado donde no hay valor',
    'header: values {low} to {high}': 'encabezado: valores de {low} a {high}',
    'no mask': 'sin máscara',
    'one validity mask': 'una máscara de validez',
    '{count} validity masks': '{count} máscaras de validez',
    'blob {size} B': 'blob {size} B',
    'band {band} decoded in {ms} ms, {count} value': 'banda {band} decodificada en {ms} ms, {count} valor',
    'band {band} decoded in {ms} ms, {count} values': 'banda {band} decodificada en {ms} ms, {count} valores',
    'Open the sample, or a .lerc tile of your own, to read its header and draw a band.':
        'Abre el ejemplo, o una tesela .lerc propia, para leer su encabezado y dibujar una banda.',
    'Terrain heights, in metres': 'Alturas del terreno, en metros',
    'Air temperature, read to 0.01 °C': 'Temperatura del aire, medida con 0,01 °C de precisión',
    'Land-cover classes, whole numbers 0 to 8': 'Clases de cobertura del suelo, números enteros de 0 a 8',
    'Random values between 0 and 1': 'Valores aleatorios entre 0 y 1',
    'This browser has no CompressionStream, so there is no gzip to compare with.':
        'Este navegador no tiene CompressionStream, así que no hay gzip con el que comparar.',
    'Lossless, LERC is {share} smaller than gzip.': 'Sin pérdida, LERC es un {share} más pequeño que gzip.',
    'Lossless, gzip is {share} smaller than LERC: long runs of the same whole number are what gzip does best.':
        'Sin pérdida, gzip es un {share} más pequeño que LERC: las largas series del mismo número entero son lo que mejor hace gzip.',
    'Within {within}, the largest error measured was {error}: LERC found the {steps} steps in the data and stored those.':
        'Dentro de {within}, el mayor error medido fue {error}: LERC encontró los pasos de {steps} de los datos y guardó esos.',
    'Within {within}, the largest error measured was {error}.':
        'Dentro de {within}, el mayor error medido fue {error}.',
    "gzip sees a float32 raster as bytes; LERC sees the values. Four 512 × 512 rasters go through this browser's own gzip and through LERC, losslessly and within a stated tolerance. Terrain and measurements come out smaller with LERC; a map of whole-number classes is where gzip wins.":
        'gzip ve un ráster float32 como bytes; LERC ve los valores. Cuatro rásteres de 512 × 512 pasan por el propio gzip de este navegador y por LERC, sin pérdida y dentro de una tolerancia indicada. El terreno y las mediciones salen más pequeños con LERC; un mapa de clases con números enteros es donde gana gzip.',
    'Compress all four': 'Comprimir los cuatro',
    "Each raster is 1,048,576 bytes of float32, generated in the module. The gzip bars come from this browser's CompressionStream and can differ a little between browsers; the LERC numbers are the same everywhere.":
        'Cada ráster son 1.048.576 bytes de float32, generados en el módulo. Las barras de gzip vienen del CompressionStream de este navegador y pueden variar un poco entre navegadores; las cifras de LERC son las mismas en todas partes.',
    'gzip, lossless': 'gzip, sin pérdida',
    'every blob was decoded again; the lossless ones came back bit for bit':
        'cada blob se volvió a decodificar; los sin pérdida volvieron bit a bit',
    'every blob was decoded again; the lossless ones came back WITH DIFFERENCES':
        'cada blob se volvió a decodificar; los sin pérdida volvieron CON DIFERENCIAS',
    'Compress the four rasters to compare gzip and LERC on each.':
        'Comprime los cuatro rásteres para comparar gzip y LERC en cada uno.',
};
