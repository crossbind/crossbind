// The Zstandard library's page (src/ports/pages.js, its examples from generated/library-examples.js) in French,
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    Zstandard: 'Zstandard',
    'Compress and decompress a buffer': 'Compresser et décompresser un tampon',
    'The two calls most zstd code makes: ZSTD_compress, and ZSTD_decompress with the original size read back from the frame.':
        'Les deux appels que fait la plupart du code zstd\u00a0: ZSTD_compress, et ZSTD_decompress avec la taille d’origine relue dans la trame.',
    'The same two calls on `zstd.h` as zstd ships it. What the C++ did for you is now yours: size and allocate each buffer (`allocBuffer` memory is released with its handle), copy bytes in and out as one character per byte, and check every return with `ZSTD_isError`. `ZSTD_getFrameContentSize` returns an `unsigned long long`, so it arrives as a BigInt.':
        'Les deux mêmes appels sur `zstd.h` tel que zstd le fournit. Ce que le code C++ faisait à votre place est désormais à votre charge\u00a0: dimensionner et allouer chaque tampon (la mémoire allouée par `allocBuffer` est libérée avec son handle), copier les octets en entrée et en sortie, un caractère par octet, et vérifier chaque valeur de retour avec `ZSTD_isError`. `ZSTD_getFrameContentSize` renvoie un `unsigned long long`, qui arrive donc sous forme de BigInt.',
    'Stream a file through zstd': 'Traiter un fichier en flux avec zstd',
    'For data you should not hold in one buffer: ZSTD_compressStream2 and ZSTD_decompressStream work file to file in 128 KB steps.':
        'Pour les données qu’il vaut mieux ne pas garder dans un seul tampon\u00a0: ZSTD_compressStream2 et ZSTD_decompressStream travaillent de fichier à fichier par blocs de 128\u00a0KB.',
    'The same two loops on `ZSTD_compressStream2` and `ZSTD_decompressStream`. `ZSTD_inBuffer` and `ZSTD_outBuffer` cross with their fields: `src` and `dst` take `allocBuffer` handles, kept while zstd uses them, and zstd moves `pos` as it reads and writes. `fread` and `fwrite` are not in `zstd.h`, so the log stays a JavaScript string: each step copies the next 128 KB slice into the input buffer and reads `pos` bytes back out of the output buffer.':
        'Les deux mêmes boucles sur `ZSTD_compressStream2` et `ZSTD_decompressStream`. `ZSTD_inBuffer` et `ZSTD_outBuffer` passent avec leurs champs\u00a0: `src` et `dst` prennent des handles `allocBuffer`, conservés tant que zstd les utilise, et zstd avance `pos` à mesure qu’il lit et écrit. `fread` et `fwrite` ne sont pas dans `zstd.h`, donc le journal reste une chaîne JavaScript\u00a0: chaque étape copie le bloc suivant de 128\u00a0KB dans le tampon d’entrée et relit `pos` octets dans le tampon de sortie.',
    'Choose a level, a checksum and a window': 'Choisir un niveau, une somme de contrôle et une fenêtre',
    'A context set up with ZSTD_CCtx_setParameter decides what every frame it writes looks like; ZSTD_getFrameHeader reads the choices back.':
        'Un contexte configuré avec ZSTD_CCtx_setParameter décide de la forme de chaque trame qu’il écrit\u202f; ZSTD_getFrameHeader relit ces choix.',
    'Setting parameters and compressing work the same way; enum values cross one member at a time (`await ZSTD_cParameter.ZSTD_c_windowLog`). Reading the choices back does not: `ZSTD_getFrameHeader` is behind `ZSTD_STATIC_LINKING_ONLY`, so JavaScript gets the content size but not the window or the checksum flag.':
        'Régler les paramètres et compresser fonctionnent de la même façon\u202f; les valeurs d’enum passent un membre à la fois (`await ZSTD_cParameter.ZSTD_c_windowLog`). Relire les choix, non\u00a0: `ZSTD_getFrameHeader` n’est accessible qu’avec `ZSTD_STATIC_LINKING_ONLY`, donc JavaScript obtient la taille du contenu, mais ni la fenêtre ni le flag de somme de contrôle.',
    'Compress small messages with a dictionary': 'Compresser de petits messages avec un dictionnaire',
    'Train once with ZDICT_trainFromBuffer, digest it once with ZSTD_createCDict and ZSTD_createDDict, then compress every message against it.':
        'Entraînez le dictionnaire une fois avec ZDICT_trainFromBuffer, préparez-le une fois avec ZSTD_createCDict et ZSTD_createDDict, puis compressez chaque message avec lui.',
    '`ZDICT_trainFromBuffer` takes the sample sizes as a `size_t` array, written here as little-endian 32-bit numbers because `size_t` is 4 bytes in wasm32 (8 on a 64-bit phone). Contexts and dictionaries are freed by hand.':
        '`ZDICT_trainFromBuffer` prend les tailles des échantillons sous forme de tableau de `size_t`, écrites ici en nombres little-endian de 32\u00a0bits parce que `size_t` fait 4\u00a0octets en wasm32 (8 sur un téléphone 64\u00a0bits). Les contextes et les dictionnaires sont libérés à la main.',
    'A zstd command-line tool': 'Un outil zstd en ligne de commande',
    'WASI has no JavaScript bindings: the program is a main() that links the library, built into one .wasm and run with wasmtime. This one streams files through zstd in 128 KB steps.':
        'WASI n’a pas de bindings JavaScript\u00a0: le programme est un main() lié à la bibliothèque, compilé en un seul .wasm et exécuté avec wasmtime. Celui-ci fait passer des fichiers en flux dans zstd par blocs de 128\u00a0KB.',
};
