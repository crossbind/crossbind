// The tiff demo apps (src/apps/tiff.jsx) in Indonesian, keyed by the English.
export default {
    '{compression}, predictor {predictor}': '{compression}, prediktor {predictor}',
    '{width} × {height} tiles': 'petak {width} × {height}',
    '{count}-row strips': 'strip {count} baris',
    'codec not in this build': 'codec tidak ada di build ini',
    'Scans, faxes, 16-bit microscope images, float elevation models and camera TIFFs, every page with its tags. MDN lists Safari as the only browser that shows TIFF images by itself ([image file type guide]({url})); here libtiff decodes the file in the page, and greyscale data too deep for a screen is stretched to its own range.':
        'Hasil pindaian, faks, gambar mikroskop 16-bit, model elevasi float, dan TIFF kamera, setiap halaman beserta tag di dalamnya. MDN mencantumkan Safari sebagai satu-satunya browser yang menampilkan gambar TIFF secara bawaan ([panduan jenis file gambar]({url})); di sini libtiff mendekode file di halaman ini, dan data skala abu-abu dengan kedalaman yang melebihi kemampuan layar direntangkan ke rentang nilainya sendiri.',
    'Open your own TIFF': 'Buka TIFF Anda sendiri',
    "The sample is a four-page TIFF the module writes itself: a CCITT Group 4 letter, a JPEG photo, 12-bit cells in 16-bit ZSTD tiles and a float elevation model with no-data. Your own file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded.":
        'Sampelnya adalah TIFF empat halaman yang ditulis modul itu sendiri: surat CCITT Group 4, foto JPEG, sel 12-bit dalam petak (tile) ZSTD 16-bit, dan model elevasi float dengan no-data. File Anda sendiri tetap di tab ini: file dipasang ke sistem file dalam memori milik modul dan tidak pernah diunggah.',
    '{count} PAGE': '{count} HALAMAN',
    '{count} PAGES': '{count} HALAMAN',
    'FIRST {count} SHOWN': '{count} PERTAMA DITAMPILKAN',
    'Page {number} cannot be drawn': 'Halaman {number} tidak dapat digambar',
    'Page {number}': 'Halaman {number}',
    PAGE: 'HALAMAN',
    'page {number} of {count}': 'halaman {number} dari {count}',
    'Page {number} of {name}': 'Halaman {number} dari {name}',
    'drawing the page…': 'menggambar halaman…',
    'Stretch between the lowest and highest sample': 'Rentangkan antara sampel terendah dan tertinggi',
    'samples from {low} to {high} spread over black to white':
        'sampel dari {low} hingga {high} disebar dari hitam ke putih',
    'no-data ({value}) is transparent': 'no-data ({value}) transparan',
    'drawn by TIFFRGBAImage, {width} × {height} on screen': 'digambar oleh TIFFRGBAImage, {width} × {height} di layar',
    'Download this page as PNG': 'Unduh halaman ini sebagai PNG',
    'ALL TAGS': 'SEMUA TAG',
    'Open the sample, or a TIFF of your own, to see its pages and tags.':
        'Buka sampel, atau TIFF Anda sendiri, untuk melihat halaman dan tag di dalamnya.',
    "Otsu's, per page": 'Otsu, per halaman',
    Uncompressed: 'Tanpa kompresi',
    "Photograph a few pages, or use the two sample photos, and get one multi-page TIFF: each page is turned black and white with Otsu's threshold, then stored with CCITT Group 4, the coding of Group 4 fax. The two sample A4 pages take 19.6 KB in all, and nothing leaves this tab.":
        'Potret beberapa halaman, atau gunakan dua foto sampel, dan dapatkan satu TIFF multihalaman: setiap halaman diubah menjadi hitam putih dengan ambang Otsu, lalu disimpan dengan CCITT Group 4, pengodean faks Group 4. Dua halaman A4 sampel berukuran total 19,6 KB, dan tidak ada yang keluar dari tab ini.',
    THRESHOLD: 'AMBANG',
    'RESOLUTION TAG': 'TAG RESOLUSI',
    'Archive the sample pages': 'Arsipkan halaman sampel',
    'Use your photos': 'Gunakan foto Anda',
    'Your photos are decoded by this browser, scaled to at most {count} pixel on the longer side and never uploaded. Flat, evenly lit pages work best: there is no perspective correction.':
        'Foto Anda didekode oleh browser ini, diskalakan menjadi paling banyak {count} piksel pada sisi yang lebih panjang, dan tidak pernah diunggah. Halaman yang datar dan pencahayaannya merata memberi hasil terbaik: tidak ada koreksi perspektif.',
    'Your photos are decoded by this browser, scaled to at most {count} pixels on the longer side and never uploaded. Flat, evenly lit pages work best: there is no perspective correction.':
        'Foto Anda didekode oleh browser ini, diskalakan menjadi paling banyak {count} piksel pada sisi yang lebih panjang, dan tidak pernah diunggah. Halaman yang datar dan pencahayaannya merata memberi hasil terbaik: tidak ada koreksi perspektif.',
    '{count} page, CCITT Group 4': '{count} halaman, CCITT Group 4',
    '{count} pages, CCITT Group 4': '{count} halaman, CCITT Group 4',
    'smaller than the same pages uncompressed': 'lebih kecil daripada halaman yang sama tanpa kompresi',
    'smaller than your photo files': 'lebih kecil daripada file foto Anda',
    'Archived page {number}': 'Halaman arsip {number}',
    'cut {value}': 'ambang {value}',
    '{share} black': '{share} hitam',
    'PAGE 1 AS A ONE-PAGE TIFF, BY CODEC': 'HALAMAN 1 SEBAGAI TIFF SATU HALAMAN, PER CODEC',
    'Smallest for this page: {codec}. CCITT Group 3 and 4 are in the TIFF 6.0 specification; Deflate and ZSTD came later as extensions, so older TIFF readers may not open them.':
        'Terkecil untuk halaman ini: {codec}. CCITT Group 3 dan 4 ada dalam spesifikasi TIFF 6.0; Deflate dan ZSTD datang kemudian sebagai ekstensi, sehingga pembaca TIFF lama mungkin tidak dapat membukanya.',
    "Threshold: Otsu's method, chosen per page.": 'Ambang: metode Otsu, dipilih per halaman.',
    'Threshold: the same fixed value on every page.': 'Ambang: nilai tetap yang sama di setiap halaman.',
    'Archive the sample pages, or your own photos, to see each page in black and white and what each codec makes of it.':
        'Arsipkan halaman sampel, atau foto Anda sendiri, untuk melihat setiap halaman dalam hitam putih dan hasil setiap codec untuknya.',
    'Fluorescent cells, 12-bit in 16-bit samples': 'Sel berfluoresensi, 12-bit dalam sampel 16-bit',
    'LZW + horizontal predictor': 'LZW + prediktor horizontal',
    'Deflate + horizontal predictor': 'Deflate + prediktor horizontal',
    'ZSTD + horizontal predictor': 'ZSTD + prediktor horizontal',
    'LERC, exact': 'LERC, persis',
    'LERC, error up to 8': 'LERC, kesalahan hingga 8',
    'Elevation in metres, 32-bit float': 'Elevasi dalam meter, float 32-bit',
    'LZW + floating-point predictor': 'LZW + prediktor titik mengambang',
    'Deflate + floating-point predictor': 'Deflate + prediktor titik mengambang',
    'ZSTD + floating-point predictor': 'ZSTD + prediktor titik mengambang',
    'LERC, error up to 0.1 m': 'LERC, kesalahan hingga 0,1 m',
    'LERC, error up to 1 m': 'LERC, kesalahan hingga 1 m',
    'max error {value}': 'kesalahan maks. {value}',
    'There is no best TIFF codec for scientific rasters, only a best one for each dataset. The module writes one raster with every codec in this build, reads each file back and compares every sample: here the floating-point predictor makes the elevation model 40% smaller with Deflate, while the horizontal predictor makes the noisy cells bigger.':
        'Tidak ada codec TIFF terbaik untuk raster ilmiah, yang ada hanyalah yang terbaik untuk setiap himpunan data. Modul menulis satu raster dengan setiap codec dalam build ini, membaca kembali setiap file, dan membandingkan setiap sampel: di sini prediktor titik mengambang membuat model elevasi 40% lebih kecil dengan Deflate, sementara prediktor horizontal membuat sel yang berderau menjadi lebih besar.',
    'RASTER, 512 × 512': 'RASTER, 512 × 512',
    'Compress it every way': 'Kompresi dengan semua cara',
    "Both rasters are generated in the module, so the sizes are the same on every machine. These are this data's sizes; other data will rank the codecs differently, and the same calls measure it. LERC can keep every sample, or trade a bounded error for size.":
        'Kedua raster dihasilkan di dalam modul, sehingga ukurannya sama di setiap mesin. Ini adalah ukuran untuk data ini; data lain akan memeringkat codec secara berbeda, dan panggilan yang sama dapat mengukurnya. LERC dapat mempertahankan setiap sampel, atau menukar kesalahan yang terbatas dengan ukuran.',
    'smaller and exact: {codec}': 'lebih kecil dan persis: {codec}',
    'raw, {bits}-bit {format}, {low} to {high}': 'mentah, {format} {bits}-bit, {low} hingga {high}',
    'Every file was read back with libtiff and compared with the original, sample by sample. Sizes include the TIFF directory.':
        'Setiap file dibaca kembali dengan libtiff dan dibandingkan dengan aslinya, sampel demi sampel. Ukuran sudah termasuk direktori TIFF.',
    'Pick a raster and compress it with every codec, to see sizes and which ones keep every sample.':
        'Pilih raster dan kompresi dengan setiap codec, untuk melihat ukuran dan codec mana yang mempertahankan setiap sampel.',
};
