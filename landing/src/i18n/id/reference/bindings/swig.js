// The reference's "SWIG directives" page (src/reference/pages/bindings/swig.js) in Indonesian, keyed by its English.
export default {
    'SWIG directives': 'Direktif SWIG',
    'How crossbind generates a SWIG interface for each header, and the caveats of writing one by hand.':
        'Cara crossbind menghasilkan antarmuka SWIG untuk setiap file header, dan hal yang perlu diperhatikan saat menulisnya secara manual.',
    'crossbind generates a SWIG `.i` interface file for every header. This page says how, and what a hand-written one must keep.':
        'crossbind menghasilkan file antarmuka SWIG `.i` untuk setiap file header. Halaman ini menjelaskan caranya, dan apa yang harus dipertahankan file yang ditulis secara manual.',
    'How auto-generation works': 'Cara kerja pembuatan otomatis',
    "For each header in cpp's `paths.header` (defaults to `paths.native`, defaults to `src/native`), crossbind generates an `.i` file with:":
        'Untuk setiap file header di `paths.header` milik cpp (secara default `paths.native`, yang secara default `src/native`), crossbind menghasilkan file `.i` dengan:',
    'The header is included as it is, `shared_ptr` support is on, and the module is named after the file. That is right for almost every header.':
        'File header disertakan apa adanya, dukungan `shared_ptr` aktif, dan modul dinamai sesuai nama file. Hal itu sudah tepat untuk hampir setiap file header.',
    Caveats: 'Hal yang perlu diperhatikan',
    '**Manual `.i` overrides the auto-gen entirely.** You\'re responsible for `%feature("shared_ptr")` and the rest. Forget them, and `shared_ptr` returns become opaque pointers in JS.':
        '**File `.i` manual sepenuhnya menggantikan hasil pembuatan otomatis.** Anda bertanggung jawab atas `%feature("shared_ptr")` dan sisanya. Jika terlupa, nilai kembalian `shared_ptr` menjadi pointer tertutup di JS.',
    '**`%include "myheader.h"` is what tells SWIG about your symbols.** Without it, the `.i` is empty even with the `%{ #include ... %}` block (that one only injects into the generated wrapper, not into SWIG\'s symbol table).':
        '**`%include "myheader.h"` adalah yang memberi tahu SWIG tentang simbol Anda.** Tanpanya, file `.i` kosong meskipun ada blok `%{ #include ... %}` (blok itu hanya menyisipkan kode ke pembungkus yang dihasilkan, bukan ke tabel simbol SWIG).',
    '**The `.i` is part of the build cache.** Edit it alone and the next build makes its bridge again; the header need not change.':
        '**File `.i` adalah bagian dari cache build.** Cukup edit file tersebut dan build berikutnya akan membuat ulang bridge untuknya; file header tidak perlu berubah.',
};
