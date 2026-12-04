// The zstd demo apps (src/apps/zstd.jsx) in French, keyed by the English.
export default {
    file: 'fichier',
    directory: 'répertoire',
    symlink: 'lien symbolique',
    hardlink: 'lien physique',
    other: 'autre',
    'Per-record compressed sizes': 'Taille compressée de chaque enregistrement',
    'The first {count} held-out records: raw size (outline), zstd alone (grey), zstd with the dictionary (green).':
        'Les {count} premiers enregistrements hors entraînement\u00a0: taille brute (contour), zstd seul (gris), zstd avec le dictionnaire (vert).',
    'A single JSON record barely compresses: there is too little of it to learn from. Train a dictionary on a thousand records and every new record compresses about four times further. The training runs here, in this tab; none of the JavaScript zstd packages we checked can train one.':
        'Un enregistrement JSON isolé se compresse à peine\u00a0: il contient trop peu de données pour qu’on en apprenne quoi que ce soit. Entraînez un dictionnaire sur un millier d’enregistrements, et chaque nouvel enregistrement se compresse environ quatre fois mieux. L’entraînement s’exécute ici, dans cet onglet\u202f; aucun des paquets zstd pour JavaScript que nous avons examinés ne sait en entraîner un.',
    'TRAIN ON': 'ENTRAÎNER SUR',
    DICTIONARY: 'DICTIONNAIRE',
    LEVEL: 'NIVEAU',
    'Drop the content size and dictionary ID from each frame':
        'Retirer de chaque trame la taille du contenu et l’ID du dictionnaire',
    'Train and compress': 'Entraîner et compresser',
    "The records look like a public API's user objects and are generated in the module, so the numbers are the same on every machine.":
        'Les enregistrements ressemblent aux objets utilisateur d’une API publique et sont générés dans le module, si bien que les chiffres sont les mêmes sur toutes les machines.',
    'smaller, with the dictionary': 'plus petit, avec le dictionnaire',
    'smaller, zstd alone': 'plus petit, zstd seul',
    '{count} record, raw': '{count} enregistrement, brut',
    '{count} records, raw': '{count} enregistrements, bruts',
    'zstd, one frame per record': 'zstd, une trame par enregistrement',
    'zstd + the {size}-byte dictionary': 'zstd + le dictionnaire de {size} octets',
    'WHAT THE TRAINER KEPT': 'CE QUE L’ENTRAÎNEMENT A GARDÉ',
    'Download the .zdict': 'Télécharger le .zdict',
    'Works with `zstd -D` and every zstd binding.': 'Fonctionne avec `zstd -D` et tous les bindings zstd.',
    'dictionary ID {id}': 'ID du dictionnaire {id}',
    'trained in {ms} ms': 'entraîné en {ms}\u00a0ms',
    'every record decoded back byte for byte': 'chaque enregistrement redécodé à l’identique, octet par octet',
    'ROUND TRIP FAILED': 'ÉCHEC DE L’ALLER-RETOUR',
    'Train a dictionary to compare zstd with and without it, record by record.':
        'Entraînez un dictionnaire pour comparer zstd avec et sans lui, enregistrement par enregistrement.',
    'Version two of a 1 MB dataset changes a few numbers and adds twenty records. zstd compresses it with version one as its dictionary, and the page wraps the result in RFC 9842 dcz framing: the Compression Dictionary Transport format Chrome decodes natively over HTTP.':
        'La version 2 d’un jeu de données de 1\u00a0MB change quelques nombres et ajoute vingt enregistrements. zstd la compresse avec la version 1 comme dictionnaire, et la page enveloppe le résultat dans le format dcz de la RFC 9842\u00a0: le format Compression Dictionary Transport que Chrome décode nativement via HTTP.',
    '{value} (fast)': '{value} (rapide)',
    '{value} (smallest)': '{value} (taille minimale)',
    'Long-distance matching': 'Correspondances à longue distance',
    'Build the update': 'Créer la mise à jour',
    'Both versions are generated in the module: v1 is 2,000 records, and v2 raises every fiftieth follower count and appends 20 records.':
        'Les deux versions sont générées dans le module\u00a0: v1 compte 2\u202f000 enregistrements, et v2 augmente un nombre d’abonnés sur cinquante et ajoute 20 enregistrements.',
    'to ship {size} B of v2': 'pour envoyer les {size}\u00a0B de v2',
    'smaller than zstd alone': 'plus petit que zstd seul',
    "v2 with this browser's gzip": 'v2 avec le gzip de ce navigateur',
    'v2 with zstd -{level}': 'v2 avec zstd -{level}',
    'v2 with zstd -{level}, v1 as the dictionary': 'v2 avec zstd -{level}, v1 comme dictionnaire',
    'dcz = 40-byte header (v1 sha-256 {sha}…) + {size}-byte zstd frame':
        'dcz = en-tête de 40 octets (sha-256 de v1 {sha}…) + trame zstd de {size} octets',
    'decoded back to v2 byte for byte': 'redécodé en v2 à l’identique, octet par octet',
    'VERIFY FAILED': 'ÉCHEC DE LA VÉRIFICATION',
    'Build the update to compare gzip, zstd, and zstd with the previous version as its dictionary.':
        'Créez la mise à jour pour comparer gzip, zstd, et zstd avec la version précédente comme dictionnaire.',
    'Open a Linux package, a backup or a dataset archive and list what is inside. zstd streams the file in 128 KB steps while the tar headers are read as they pass, so nothing is unpacked, and windows up to 1 GiB decode, far past the 32 MB that fzstd, the popular pure-JavaScript decoder, supports.':
        'Ouvrez un paquet Linux, une sauvegarde ou une archive de jeu de données, et listez son contenu. zstd lit le fichier en flux, par pas de 128\u00a0KB, pendant que les en-têtes tar sont lus au passage\u00a0: rien n’est donc extrait, et des fenêtres jusqu’à 1\u00a0GiB se décodent, bien au-delà des 32\u00a0MB que prend en charge fzstd, le décodeur populaire écrit entièrement en JavaScript.',
    'Open your own .zst': 'Ouvrir votre .zst',
    "The sample is a three-file .tar.zst the module writes itself. Your own file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded.":
        'L’exemple est un .tar.zst de trois fichiers que le module écrit lui-même. Votre fichier reste dans cet onglet\u00a0: il est monté dans le système de fichiers en mémoire du module et n’est jamais envoyé.',
    window: 'fenêtre',
    'not stored': 'non enregistrée',
    'content size': 'taille du contenu',
    checksum: 'somme de contrôle',
    plain: 'simple',
    'files inside': 'fichiers contenus',
    'not a tar archive': 'pas une archive tar',
    'Show the first 2 KB': 'Afficher les 2 premiers KB',
    'FIRST 2 KB OF {name}': '{name}\u00a0: LES 2 PREMIERS KB',
    'FIRST 2 KB': 'LES 2 PREMIERS KB',
    '{size} B decoded in a stream': '{size}\u00a0B décodés en flux',
    'Open the sample, or a .zst or .tar.zst of your own, to see its frame header and what is inside.':
        'Ouvrez l’exemple, ou votre propre .zst ou .tar.zst, pour voir l’en-tête de sa trame et ce qu’il contient.',
};
