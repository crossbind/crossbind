// The lerc demo apps (src/apps/lerc.jsx) in German, keyed by the English.
export default {
    'Mountains, 30 m cells (15 km)': 'Gebirge, Zellen von 30 m (15 km)',
    'Lowland, 2 m cells (1 km)': 'Tiefland, Zellen von 2 m (1 km)',
    "LERC stores a raster so that no value moves by more than the error you choose. Here a 512 × 512 elevation model is encoded at six budgets, from lossless to 5 m, then every height is decoded and compared with the original. Esri's own lerc package on npm and loaders.gl only decode it; this is Esri's C++ library, compiled by crossbind, encoding in your tab.":
        'LERC speichert ein Raster so, dass sich kein Wert um mehr als den Fehler verschiebt, den du wählst. Hier wird ein Höhenmodell von 512 × 512 mit sechs Budgets kodiert, von verlustfrei bis 5 m, dann wird jede Höhe dekodiert und mit dem Original verglichen. Das eigene lerc-Paket von Esri auf npm und loaders.gl dekodieren es nur; das hier ist die C++-Bibliothek von Esri, kompiliert von crossbind, die in deinem Tab kodiert.',
    TERRAIN: 'GELÄNDE',
    'Compress at every budget': 'Mit jedem Budget komprimieren',
    'PICK A BUDGET': 'BUDGET WÄHLEN',
    'float32, as stored in memory': 'float32, wie im Speicher abgelegt',
    'gzip in this browser (lossless)': 'gzip in diesem Browser (verlustfrei)',
    'LERC within {budget}': 'LERC innerhalb von {budget}',
    'LERC, lossless': 'LERC, verlustfrei',
    'The terrain is generated in the module from integer noise, so the sizes are the same on every machine.':
        'Das Gelände wird im Modul aus ganzzahligem Rauschen generiert, daher sind die Größen auf jedem Rechner gleich.',
    'smaller, within {budget}': 'kleiner, innerhalb von {budget}',
    'smaller, lossless': 'kleiner, verlustfrei',
    'largest error, measured': 'größter Fehler, gemessen',
    'Original relief': 'Ursprüngliches Relief',
    'Relief after LERC, {budget}': 'Relief nach LERC, {budget}',
    'Where heights moved': 'Wo sich Höhen verschoben haben',
    'Where heights moved: clear is 0, full colour is {budget}':
        'Wo sich Höhen verschoben haben: transparent ist 0, volle Farbe ist {budget}',
    'Nothing moved: every bit is back': 'Nichts hat sich verschoben: Jedes Bit ist zurück',
    'Showing the original': 'Original wird angezeigt',
    'Compare with the original': 'Mit dem Original vergleichen',
    'Download the .lerc': '.lerc herunterladen',
    'all {count} heights decoded and compared': 'alle {count} Höhen dekodiert und verglichen',
    'within the budget': 'innerhalb des Budgets',
    'OVER THE BUDGET': 'ÜBER DEM BUDGET',
    'maxZError {value} in the blob': 'maxZError {value} im Blob',
    'encoded in {encode} ms, decoded in {decode} ms': 'in {encode} ms kodiert, in {decode} ms dekodiert',
    'Compress the terrain to see how size and error trade off, budget by budget.':
        'Komprimiere das Gelände, um zu sehen, wie sich Größe und Fehler gegeneinander aufwiegen, Budget für Budget.',
    'none: lossless': 'keiner: verlustfrei',
    '0.5: exact for integers': '0,5: exakt für Ganzzahlen',
    'ArcGIS elevation services send each tile as a LERC blob. Open one to read its header without decoding: size, data type, bands, how many pixels hold a value, the value range and the error it was stored with. Then decode a band and draw it. Legacy Lerc1 tiles, the kind ArcGIS Terrain 3D serves, open too.':
        'Die Höhendienste von ArcGIS senden jede Kachel als LERC-Blob. Öffne einen, um seinen Header ohne Dekodieren zu lesen: Größe, Datentyp, Bänder, wie viele Pixel einen Wert enthalten, den Wertebereich und den Fehler, mit dem er gespeichert wurde. Dekodiere dann ein Band und zeichne es. Auch alte Lerc1-Kacheln, wie sie ArcGIS Terrain 3D ausliefert, lassen sich öffnen.',
    'Open your own .lerc': 'Eigene .lerc öffnen',
    "The sample is written by the module: the lowland from the first app as an island, the sea below 56 m left out through LERC's validity mask. Your own file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded.":
        'Das Beispiel schreibt das Modul: das Tiefland aus der ersten App als Insel, das Meer unter 56 m über die Gültigkeitsmaske von LERC ausgelassen. Deine eigene Datei bleibt in diesem Tab: Sie wird in das Dateisystem im Speicher des Moduls eingehängt, nie hochgeladen.',
    BAND: 'BAND',
    codec: 'Codec',
    '{count} value per pixel': '{count} Wert pro Pixel',
    '{count} values per pixel': '{count} Werte pro Pixel',
    pixels: 'Pixel',
    '{count} band': '{count} Band',
    '{count} bands': '{count} Bänder',
    'of pixels hold a value': 'der Pixel enthalten einen Wert',
    'error it was stored with': 'Fehler, mit dem gespeichert wurde',
    'Band {band}: dark at {low}, light at {high}': 'Band {band}: dunkel bei {low}, hell bei {high}',
    'hatched where there is no value': 'schraffiert, wo kein Wert vorliegt',
    'header: values {low} to {high}': 'Header: Werte {low} bis {high}',
    'no mask': 'keine Maske',
    'one validity mask': 'eine Gültigkeitsmaske',
    '{count} validity masks': '{count} Gültigkeitsmasken',
    'blob {size} B': 'Blob {size} B',
    'band {band} decoded in {ms} ms, {count} value': 'Band {band} in {ms} ms dekodiert, {count} Wert',
    'band {band} decoded in {ms} ms, {count} values': 'Band {band} in {ms} ms dekodiert, {count} Werte',
    'Open the sample, or a .lerc tile of your own, to read its header and draw a band.':
        'Öffne das Beispiel oder eine eigene .lerc-Kachel, um den Header zu lesen und ein Band zu zeichnen.',
    'Terrain heights, in metres': 'Geländehöhen, in Metern',
    'Air temperature, read to 0.01 °C': 'Lufttemperatur, auf 0,01 °C genau gemessen',
    'Land-cover classes, whole numbers 0 to 8': 'Landbedeckungsklassen, ganze Zahlen von 0 bis 8',
    'Random values between 0 and 1': 'Zufallswerte zwischen 0 und 1',
    'This browser has no CompressionStream, so there is no gzip to compare with.':
        'Dieser Browser hat kein CompressionStream, daher gibt es kein gzip zum Vergleich.',
    'Lossless, LERC is {share} smaller than gzip.': 'Verlustfrei ist LERC {share} kleiner als gzip.',
    'Lossless, gzip is {share} smaller than LERC: long runs of the same whole number are what gzip does best.':
        'Verlustfrei ist gzip {share} kleiner als LERC: Lange Folgen derselben ganzen Zahl kann gzip am besten.',
    'Within {within}, the largest error measured was {error}: LERC found the {steps} steps in the data and stored those.':
        'Innerhalb von {within} betrug der größte gemessene Fehler {error}: LERC hat die Stufen von {steps} in den Daten gefunden und diese gespeichert.',
    'Within {within}, the largest error measured was {error}.':
        'Innerhalb von {within} betrug der größte gemessene Fehler {error}.',
    "gzip sees a float32 raster as bytes; LERC sees the values. Four 512 × 512 rasters go through this browser's own gzip and through LERC, losslessly and within a stated tolerance. Terrain and measurements come out smaller with LERC; a map of whole-number classes is where gzip wins.":
        'gzip sieht ein float32-Raster als Bytes; LERC sieht die Werte. Vier Raster von 512 × 512 gehen durch das eigene gzip dieses Browsers und durch LERC, verlustfrei und innerhalb einer angegebenen Toleranz. Gelände und Messwerte werden mit LERC kleiner; bei einer Karte aus ganzzahligen Klassen gewinnt gzip.',
    'Compress all four': 'Alle vier komprimieren',
    "Each raster is 1,048,576 bytes of float32, generated in the module. The gzip bars come from this browser's CompressionStream and can differ a little between browsers; the LERC numbers are the same everywhere.":
        'Jedes Raster besteht aus 1.048.576 Bytes float32, im Modul generiert. Die gzip-Balken stammen aus dem CompressionStream dieses Browsers und können zwischen Browsern leicht abweichen; die Zahlen von LERC sind überall gleich.',
    'gzip, lossless': 'gzip, verlustfrei',
    'every blob was decoded again; the lossless ones came back bit for bit':
        'jeder Blob wurde erneut dekodiert; die verlustfreien kamen Bit für Bit zurück',
    'every blob was decoded again; the lossless ones came back WITH DIFFERENCES':
        'jeder Blob wurde erneut dekodiert; die verlustfreien kamen MIT ABWEICHUNGEN zurück',
    'Compress the four rasters to compare gzip and LERC on each.':
        'Komprimiere die vier Raster, um gzip und LERC an jedem zu vergleichen.',
};
