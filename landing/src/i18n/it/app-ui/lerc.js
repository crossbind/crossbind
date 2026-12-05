// The lerc demo apps (src/apps/lerc.jsx) in Italian, keyed by the English.
export default {
    'Mountains, 30 m cells (15 km)': 'Montagne, celle da 30 m (15 km)',
    'Lowland, 2 m cells (1 km)': 'Pianura, celle da 2 m (1 km)',
    "LERC stores a raster so that no value moves by more than the error you choose. Here a 512 × 512 elevation model is encoded at six budgets, from lossless to 5 m, then every height is decoded and compared with the original. Esri's own lerc package on npm and loaders.gl only decode it; this is Esri's C++ library, compiled by crossbind, encoding in your tab.":
        'LERC memorizza un raster in modo che nessun valore si sposti più dell’errore che scegli. Qui un modello di elevazione 512 × 512 viene codificato con sei margini di errore, da senza perdita a 5 m, poi ogni quota viene decodificata e confrontata con l’originale. Il pacchetto lerc di Esri su npm e loaders.gl si limitano a decodificarlo; questa è la libreria C++ di Esri, compilata da crossbind, che codifica nella tua scheda.',
    TERRAIN: 'TERRENO',
    'Compress at every budget': 'Comprimi con ogni margine',
    'PICK A BUDGET': 'SCEGLI UN MARGINE',
    'float32, as stored in memory': 'float32, come memorizzato in memoria',
    'gzip in this browser (lossless)': 'gzip in questo browser (senza perdita)',
    'LERC within {budget}': 'LERC entro {budget}',
    'LERC, lossless': 'LERC, senza perdita',
    'The terrain is generated in the module from integer noise, so the sizes are the same on every machine.':
        'Il terreno è generato nel modulo da rumore intero, quindi le dimensioni sono le stesse su ogni macchina.',
    'smaller, within {budget}': 'più piccolo, entro {budget}',
    'smaller, lossless': 'più piccolo, senza perdita',
    'largest error, measured': 'errore massimo, misurato',
    'Original relief': 'Rilievo originale',
    'Relief after LERC, {budget}': 'Rilievo dopo LERC, {budget}',
    'Where heights moved': 'Dove le quote si sono spostate',
    'Where heights moved: clear is 0, full colour is {budget}':
        'Dove le quote si sono spostate: trasparente è 0, colore pieno è {budget}',
    'Nothing moved: every bit is back': 'Nulla si è spostato: ogni bit è tornato',
    'Showing the original': 'Stai vedendo l’originale',
    'Compare with the original': 'Confronta con l’originale',
    'Download the .lerc': 'Scarica il .lerc',
    'all {count} heights decoded and compared': 'tutte le {count} quote decodificate e confrontate',
    'within the budget': 'entro il margine',
    'OVER THE BUDGET': 'OLTRE IL MARGINE',
    'maxZError {value} in the blob': 'maxZError {value} nel blob',
    'encoded in {encode} ms, decoded in {decode} ms': 'codificato in {encode} ms, decodificato in {decode} ms',
    'Compress the terrain to see how size and error trade off, budget by budget.':
        'Comprimi il terreno per vedere come si bilanciano dimensione ed errore, margine per margine.',
    'none: lossless': 'nessuno: senza perdita',
    '0.5: exact for integers': '0,5: esatto per gli interi',
    'ArcGIS elevation services send each tile as a LERC blob. Open one to read its header without decoding: size, data type, bands, how many pixels hold a value, the value range and the error it was stored with. Then decode a band and draw it. Legacy Lerc1 tiles, the kind ArcGIS Terrain 3D serves, open too.':
        'I servizi di elevazione di ArcGIS inviano ogni tile come blob LERC. Aprine una per leggerne l’intestazione senza decodificarla: dimensione, tipo di dati, bande, quanti pixel contengono un valore, l’intervallo dei valori e l’errore con cui è stata memorizzata. Poi decodifica una banda e disegnala. Si aprono anche le vecchie tile Lerc1, quelle servite da ArcGIS Terrain 3D.',
    'Open your own .lerc': 'Apri un tuo .lerc',
    "The sample is written by the module: the lowland from the first app as an island, the sea below 56 m left out through LERC's validity mask. Your own file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded.":
        'L’esempio è scritto dal modulo: la pianura della prima app come isola, con il mare sotto i 56 m escluso tramite la maschera di validità di LERC. Il tuo file resta in questa scheda: viene montato nel filesystem in memoria del modulo, mai caricato.',
    BAND: 'BANDA',
    codec: 'codec',
    '{count} value per pixel': '{count} valore per pixel',
    '{count} values per pixel': '{count} valori per pixel',
    pixels: 'pixel',
    '{count} band': '{count} banda',
    '{count} bands': '{count} bande',
    'of pixels hold a value': 'dei pixel contiene un valore',
    'error it was stored with': 'errore con cui è stata memorizzata',
    'Band {band}: dark at {low}, light at {high}': 'Banda {band}: scura a {low}, chiara a {high}',
    'hatched where there is no value': 'tratteggiata dove non c’è valore',
    'header: values {low} to {high}': 'intestazione: valori da {low} a {high}',
    'no mask': 'nessuna maschera',
    'one validity mask': 'una maschera di validità',
    '{count} validity masks': '{count} maschere di validità',
    'blob {size} B': 'blob {size} B',
    'band {band} decoded in {ms} ms, {count} value': 'banda {band} decodificata in {ms} ms, {count} valore',
    'band {band} decoded in {ms} ms, {count} values': 'banda {band} decodificata in {ms} ms, {count} valori',
    'Open the sample, or a .lerc tile of your own, to read its header and draw a band.':
        'Apri l’esempio, o una tua tile .lerc, per leggerne l’intestazione e disegnare una banda.',
    'Terrain heights, in metres': 'Quote del terreno, in metri',
    'Air temperature, read to 0.01 °C': 'Temperatura dell’aria, rilevata a 0,01 °C',
    'Land-cover classes, whole numbers 0 to 8': 'Classi di copertura del suolo, numeri interi da 0 a 8',
    'Random values between 0 and 1': 'Valori casuali tra 0 e 1',
    'This browser has no CompressionStream, so there is no gzip to compare with.':
        'Questo browser non ha CompressionStream, quindi non c’è gzip con cui confrontare.',
    'Lossless, LERC is {share} smaller than gzip.': 'Senza perdita, LERC è più piccolo di gzip del {share}.',
    'Lossless, gzip is {share} smaller than LERC: long runs of the same whole number are what gzip does best.':
        'Senza perdita, gzip è più piccolo di LERC del {share}: lunghe sequenze dello stesso numero intero sono ciò che gzip sa fare meglio.',
    'Within {within}, the largest error measured was {error}: LERC found the {steps} steps in the data and stored those.':
        'Entro {within}, l’errore massimo misurato è stato {error}: LERC ha trovato nei dati i passi da {steps} e ha memorizzato quelli.',
    'Within {within}, the largest error measured was {error}.':
        'Entro {within}, l’errore massimo misurato è stato {error}.',
    "gzip sees a float32 raster as bytes; LERC sees the values. Four 512 × 512 rasters go through this browser's own gzip and through LERC, losslessly and within a stated tolerance. Terrain and measurements come out smaller with LERC; a map of whole-number classes is where gzip wins.":
        'gzip vede un raster float32 come byte; LERC vede i valori. Quattro raster 512 × 512 passano per il gzip di questo browser e per LERC, senza perdita ed entro una tolleranza dichiarata. Terreno e misure escono più piccoli con LERC; una mappa di classi a numeri interi è dove vince gzip.',
    'Compress all four': 'Comprimi tutti e quattro',
    "Each raster is 1,048,576 bytes of float32, generated in the module. The gzip bars come from this browser's CompressionStream and can differ a little between browsers; the LERC numbers are the same everywhere.":
        'Ogni raster è di 1.048.576 byte di float32, generato nel modulo. Le barre gzip vengono dal CompressionStream di questo browser e possono variare un po’ tra i browser; i numeri di LERC sono gli stessi ovunque.',
    'gzip, lossless': 'gzip, senza perdita',
    'every blob was decoded again; the lossless ones came back bit for bit':
        'ogni blob è stato decodificato di nuovo; quelli senza perdita sono tornati identici bit per bit',
    'every blob was decoded again; the lossless ones came back WITH DIFFERENCES':
        'ogni blob è stato decodificato di nuovo; quelli senza perdita sono tornati CON DIFFERENZE',
    'Compress the four rasters to compare gzip and LERC on each.':
        'Comprimi i quattro raster per confrontare gzip e LERC su ciascuno.',
};
