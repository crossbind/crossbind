// The Zstandard library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Polish,
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    Zstandard: 'Zstandard',
    'Compress and decompress a buffer': 'Skompresuj i zdekompresuj bufor',
    'The two calls most zstd code makes: ZSTD_compress, and ZSTD_decompress with the original size read back from the frame.':
        'Dwa wywołania, które wykonuje większość kodu zstd: ZSTD_compress i ZSTD_decompress z oryginalnym rozmiarem odczytanym z ramki.',
    'The same two calls on `zstd.h` as zstd ships it. What the C++ did for you is now yours: size and allocate each buffer (`allocBuffer` memory is released with its handle), copy bytes in and out as one character per byte, and check every return with `ZSTD_isError`. `ZSTD_getFrameContentSize` returns an `unsigned long long`, so it arrives as a BigInt.':
        'Te same dwa wywołania na `zstd.h` w postaci, w jakiej dostarcza go zstd. To, co kod C++ robił za Ciebie, należy teraz do Ciebie: ustal rozmiar i zaalokuj każdy bufor (pamięć `allocBuffer` jest zwalniana razem z uchwytem), kopiuj bajty do środka i z powrotem po jednym znaku na bajt i sprawdzaj każdą zwracaną wartość przez `ZSTD_isError`. `ZSTD_getFrameContentSize` zwraca `unsigned long long`, więc wynik trafia do kodu JavaScript jako BigInt.',
    'Stream a file through zstd': 'Przepuść plik strumieniowo przez zstd',
    'For data you should not hold in one buffer: ZSTD_compressStream2 and ZSTD_decompressStream work file to file in 128 KB steps.':
        'Dla danych, których nie warto trzymać w jednym buforze: ZSTD_compressStream2 i ZSTD_decompressStream przetwarzają dane z pliku do pliku krokami po 128 KB.',
    'The same two loops on `ZSTD_compressStream2` and `ZSTD_decompressStream`. `ZSTD_inBuffer` and `ZSTD_outBuffer` cross with their fields: `src` and `dst` take `allocBuffer` handles, kept while zstd uses them, and zstd moves `pos` as it reads and writes. `fread` and `fwrite` are not in `zstd.h`, so the log stays a JavaScript string: each step copies the next 128 KB slice into the input buffer and reads `pos` bytes back out of the output buffer.':
        'Te same dwie pętle na `ZSTD_compressStream2` i `ZSTD_decompressStream`. `ZSTD_inBuffer` i `ZSTD_outBuffer` przechodzą ze swoimi polami: `src` i `dst` przyjmują uchwyty `allocBuffer`, zachowywane, dopóki zstd ich używa, a zstd przesuwa `pos` w miarę odczytu i zapisu. `fread` i `fwrite` nie należą do `zstd.h`, więc dziennik pozostaje ciągiem JavaScript: każdy krok kopiuje kolejny fragment 128 KB do bufora wejściowego i odczytuje `pos` bajtów z bufora wyjściowego.',
    'Choose a level, a checksum and a window': 'Wybierz poziom, sumę kontrolną i okno',
    'A context set up with ZSTD_CCtx_setParameter decides what every frame it writes looks like; ZSTD_getFrameHeader reads the choices back.':
        'Kontekst skonfigurowany przez ZSTD_CCtx_setParameter decyduje, jak wygląda każda zapisywana przez niego ramka; ZSTD_getFrameHeader odczytuje te wybory z powrotem.',
    'Setting parameters and compressing work the same way; enum values cross one member at a time (`await ZSTD_cParameter.ZSTD_c_windowLog`). Reading the choices back does not: `ZSTD_getFrameHeader` is behind `ZSTD_STATIC_LINKING_ONLY`, so JavaScript gets the content size but not the window or the checksum flag.':
        'Ustawianie parametrów i kompresja działają tak samo; wartości typów wyliczeniowych przechodzą po jednym elemencie (`await ZSTD_cParameter.ZSTD_c_windowLog`). Odczyt wyborów już nie: `ZSTD_getFrameHeader` jest ukryte za `ZSTD_STATIC_LINKING_ONLY`, więc JavaScript dostaje rozmiar zawartości, ale nie okno ani flagę sumy kontrolnej.',
    'Compress small messages with a dictionary': 'Kompresuj krótkie wiadomości ze słownikiem',
    'Train once with ZDICT_trainFromBuffer, digest it once with ZSTD_createCDict and ZSTD_createDDict, then compress every message against it.':
        'Wytrenuj słownik raz przez ZDICT_trainFromBuffer, przetwórz go raz przez ZSTD_createCDict i ZSTD_createDDict, a potem kompresuj względem niego każdą wiadomość.',
    '`ZDICT_trainFromBuffer` takes the sample sizes as a `size_t` array, written here as little-endian 32-bit numbers because `size_t` is 4 bytes in wasm32 (8 on a 64-bit phone). Contexts and dictionaries are freed by hand.':
        '`ZDICT_trainFromBuffer` przyjmuje rozmiary próbek jako tablicę `size_t`, zapisaną tutaj jako 32-bitowe liczby little-endian, ponieważ `size_t` ma 4 bajty w wasm32 (8 na 64-bitowym telefonie). Konteksty i słowniki są zwalniane ręcznie.',
    'A zstd command-line tool': 'Narzędzie wiersza poleceń zstd',
    'WASI has no JavaScript bindings: the program is a main() that links the library, built into one .wasm and run with wasmtime. This one streams files through zstd in 128 KB steps.':
        'WASI nie ma bindingów JavaScript: program to funkcja main() linkująca bibliotekę, zbudowany w jeden plik .wasm i uruchamiany w środowisku wasmtime. Ten program przetwarza pliki strumieniowo przez zstd krokami po 128 KB.',
};
