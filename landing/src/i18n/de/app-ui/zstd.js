// The zstd demo apps (src/apps/zstd.jsx) in German, keyed by the English.
export default {
    file: 'Datei',
    directory: 'Verzeichnis',
    symlink: 'Symlink',
    hardlink: 'Hardlink',
    other: 'anderes',
    'Per-record compressed sizes': 'Komprimierte Größen pro Datensatz',
    'The first {count} held-out records: raw size (outline), zstd alone (grey), zstd with the dictionary (green).':
        'Die ersten {count} zurückgehaltenen Datensätze: Rohgröße (Umriss), zstd allein (grau), zstd mit dem Wörterbuch (grün).',
    'A single JSON record barely compresses: there is too little of it to learn from. Train a dictionary on a thousand records and every new record compresses about four times further. The training runs here, in this tab; none of the JavaScript zstd packages we checked can train one.':
        'Ein einzelner JSON-Datensatz lässt sich kaum komprimieren: Es gibt zu wenig davon, um daraus zu lernen. Trainiere ein Wörterbuch an tausend Datensätzen, und jeder neue Datensatz wird etwa viermal stärker komprimiert. Das Training läuft hier, in diesem Tab; keines der JavaScript-Pakete für zstd, die wir geprüft haben, kann eines trainieren.',
    'TRAIN ON': 'TRAINIEREN AN',
    DICTIONARY: 'WÖRTERBUCH',
    LEVEL: 'STUFE',
    'Drop the content size and dictionary ID from each frame':
        'Inhaltsgröße und Wörterbuch-ID aus jedem Frame weglassen',
    'Train and compress': 'Trainieren und komprimieren',
    "The records look like a public API's user objects and are generated in the module, so the numbers are the same on every machine.":
        'Die Datensätze sehen aus wie die Benutzerobjekte einer öffentlichen API und werden im Modul generiert, daher sind die Zahlen auf jedem Rechner gleich.',
    'smaller, with the dictionary': 'kleiner, mit dem Wörterbuch',
    'smaller, zstd alone': 'kleiner, zstd allein',
    '{count} record, raw': '{count} Datensatz, roh',
    '{count} records, raw': '{count} Datensätze, roh',
    'zstd, one frame per record': 'zstd, ein Frame pro Datensatz',
    'zstd + the {size}-byte dictionary': 'zstd + das Wörterbuch mit {size} Bytes',
    'WHAT THE TRAINER KEPT': 'WAS DER TRAINER BEHALTEN HAT',
    'Download the .zdict': '.zdict herunterladen',
    'Works with `zstd -D` and every zstd binding.': 'Funktioniert mit `zstd -D` und jedem Binding für zstd.',
    'dictionary ID {id}': 'Wörterbuch-ID {id}',
    'trained in {ms} ms': 'in {ms} ms trainiert',
    'every record decoded back byte for byte': 'jeder Datensatz Byte für Byte zurückdekodiert',
    'ROUND TRIP FAILED': 'ROUNDTRIP FEHLGESCHLAGEN',
    'Train a dictionary to compare zstd with and without it, record by record.':
        'Trainiere ein Wörterbuch, um zstd mit und ohne Wörterbuch zu vergleichen, Datensatz für Datensatz.',
    'Version two of a 1 MB dataset changes a few numbers and adds twenty records. zstd compresses it with version one as its dictionary, and the page wraps the result in RFC 9842 dcz framing: the Compression Dictionary Transport format Chrome decodes natively over HTTP.':
        'Version zwei eines Datenbestands von 1 MB ändert ein paar Zahlen und fügt zwanzig Datensätze hinzu. zstd komprimiert sie mit Version eins als Wörterbuch, und die Seite verpackt das Ergebnis im dcz-Framing aus RFC 9842: dem Format von Compression Dictionary Transport, das Chrome nativ über HTTP dekodiert.',
    '{value} (fast)': '{value} (schnell)',
    '{value} (smallest)': '{value} (am kleinsten)',
    'Long-distance matching': 'Long-Distance-Matching',
    'Build the update': 'Update bauen',
    'Both versions are generated in the module: v1 is 2,000 records, and v2 raises every fiftieth follower count and appends 20 records.':
        'Beide Versionen werden im Modul generiert: v1 umfasst 2.000 Datensätze, und v2 erhöht jede fünfzigste Follower-Zahl und hängt 20 Datensätze an.',
    'to ship {size} B of v2': 'um {size} B von v2 auszuliefern',
    'smaller than zstd alone': 'kleiner als zstd allein',
    "v2 with this browser's gzip": 'v2 mit dem gzip dieses Browsers',
    'v2 with zstd -{level}': 'v2 mit zstd -{level}',
    'v2 with zstd -{level}, v1 as the dictionary': 'v2 mit zstd -{level}, v1 als Wörterbuch',
    'dcz = 40-byte header (v1 sha-256 {sha}…) + {size}-byte zstd frame':
        'dcz = 40-Byte-Header (v1 sha-256 {sha}…) + zstd-Frame mit {size} Bytes',
    'decoded back to v2 byte for byte': 'Byte für Byte zu v2 zurückdekodiert',
    'VERIFY FAILED': 'PRÜFUNG FEHLGESCHLAGEN',
    'Build the update to compare gzip, zstd, and zstd with the previous version as its dictionary.':
        'Baue das Update, um gzip, zstd und zstd mit der vorigen Version als Wörterbuch zu vergleichen.',
    'Open a Linux package, a backup or a dataset archive and list what is inside. zstd streams the file in 128 KB steps while the tar headers are read as they pass, so nothing is unpacked, and windows up to 1 GiB decode, far past the 32 MB that fzstd, the popular pure-JavaScript decoder, supports.':
        'Öffne ein Linux-Paket, ein Backup oder ein Datenarchiv und liste auf, was darin steckt. zstd streamt die Datei in Schritten von 128 KB, während die tar-Header im Vorbeilaufen gelesen werden, daher wird nichts entpackt, und Fenster bis zu 1 GiB lassen sich dekodieren, weit über die 32 MB hinaus, die fzstd, der beliebte Decoder in reinem JavaScript, unterstützt.',
    'Open your own .zst': 'Eigene .zst öffnen',
    "The sample is a three-file .tar.zst the module writes itself. Your own file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded.":
        'Das Beispiel ist eine .tar.zst mit drei Dateien, die das Modul selbst schreibt. Deine eigene Datei bleibt in diesem Tab: Sie wird in das Dateisystem im Speicher des Moduls eingehängt, nie hochgeladen.',
    window: 'Fenster',
    'not stored': 'nicht gespeichert',
    'content size': 'Inhaltsgröße',
    checksum: 'Prüfsumme',
    plain: 'einfach',
    'files inside': 'enthaltene Dateien',
    'not a tar archive': 'kein tar-Archiv',
    'Show the first 2 KB': 'Die ersten 2 KB anzeigen',
    'FIRST 2 KB OF {name}': 'ERSTE 2 KB VON {name}',
    'FIRST 2 KB': 'ERSTE 2 KB',
    '{size} B decoded in a stream': '{size} B im Stream dekodiert',
    'Open the sample, or a .zst or .tar.zst of your own, to see its frame header and what is inside.':
        'Öffne das Beispiel oder eine eigene .zst oder .tar.zst, um den Frame-Header zu sehen und was darin steckt.',
};
