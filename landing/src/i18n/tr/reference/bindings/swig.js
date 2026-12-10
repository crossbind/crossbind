// The reference's "SWIG directives" page (src/reference/pages/bindings/swig.js) in Turkish, keyed by its English.
export default {
    'SWIG directives': 'SWIG yönergeleri',
    'How crossbind generates a SWIG interface for each header, and the caveats of writing one by hand.':
        "crossbind'ın her başlık dosyası için nasıl bir SWIG arayüzü ürettiği ve birini elle yazarken dikkat edilmesi gerekenler.",
    'crossbind generates a SWIG `.i` interface file for every header. This page says how, and what a hand-written one must keep.':
        'crossbind her başlık dosyası için bir SWIG `.i` arayüz dosyası üretir. Bu sayfa bunu nasıl yaptığını ve elle yazılmış bir arayüzün neyi koruması gerektiğini anlatır.',
    'How auto-generation works': 'Otomatik üretim nasıl çalışır',
    "For each header in cpp's `paths.header` (defaults to `paths.native`, defaults to `src/native`), crossbind generates an `.i` file with:":
        "cpp'nin `paths.header` değerindeki her başlık dosyası için (varsayılanı `paths.native`, onun da varsayılanı `src/native`), crossbind şunları içeren bir `.i` dosyası üretir:",
    'The header is included as it is, `shared_ptr` support is on, and the module is named after the file. That is right for almost every header.':
        'Başlık dosyası olduğu gibi dahil edilir, `shared_ptr` desteği açıktır ve modül dosyanın adını alır. Bu, neredeyse her başlık dosyası için doğrudur.',
    Caveats: 'Dikkat edilmesi gerekenler',
    '**Manual `.i` overrides the auto-gen entirely.** You\'re responsible for `%feature("shared_ptr")` and the rest. Forget them, and `shared_ptr` returns become opaque pointers in JS.':
        '**Elle yazılmış bir `.i`, otomatik üretimin yerini tamamen alır.** `%feature("shared_ptr")` ve geri kalanından siz sorumlusunuz. Onları unutursanız `shared_ptr` dönüşleri JS\'te opak işaretçilere dönüşür.',
    '**`%include "myheader.h"` is what tells SWIG about your symbols.** Without it, the `.i` is empty even with the `%{ #include ... %}` block (that one only injects into the generated wrapper, not into SWIG\'s symbol table).':
        '**SWIG\'e sembollerinizi bildiren `%include "myheader.h"` satırıdır.** O olmadan `.i`, `%{ #include ... %}` bloğu olsa bile boştur (o blok yalnızca üretilen sarmalayıcıya eklenir, SWIG\'in sembol tablosuna değil).',
    '**The `.i` is part of the build cache.** Edit it alone and the next build makes its bridge again; the header need not change.':
        '**`.i` derleme önbelleğinin bir parçasıdır.** Yalnızca onu düzenleyin, bir sonraki derleme köprüsünü yeniden oluşturur; başlık dosyasının değişmesi gerekmez.',
};
