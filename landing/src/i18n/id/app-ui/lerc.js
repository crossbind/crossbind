// The lerc demo apps (src/apps/lerc.jsx) in Indonesian, keyed by the English.
export default {
    'Mountains, 30 m cells (15 km)': 'Pegunungan, sel 30 m (15 km)',
    'Lowland, 2 m cells (1 km)': 'Dataran rendah, sel 2 m (1 km)',
    "LERC stores a raster so that no value moves by more than the error you choose. Here a 512 × 512 elevation model is encoded at six budgets, from lossless to 5 m, then every height is decoded and compared with the original. Esri's own lerc package on npm and loaders.gl only decode it; this is Esri's C++ library, compiled by crossbind, encoding in your tab.":
        'LERC menyimpan raster sehingga tidak ada nilai yang bergeser melebihi margin kesalahan yang Anda pilih. Di sini model elevasi 512 × 512 dienkode dengan enam margin kesalahan, dari lossless hingga 5 m, lalu setiap ketinggian didekode dan dibandingkan dengan aslinya. Paket lerc milik Esri sendiri di npm dan loaders.gl hanya mendekodenya; ini adalah pustaka C++ Esri, yang dikompilasi oleh crossbind, yang mengenkode di tab Anda.',
    TERRAIN: 'MEDAN',
    'Compress at every budget': 'Kompresi dengan semua margin',
    'PICK A BUDGET': 'PILIH MARGIN',
    'float32, as stored in memory': 'float32, seperti disimpan di memori',
    'gzip in this browser (lossless)': 'gzip di browser ini (lossless)',
    'LERC within {budget}': 'LERC dalam batas {budget}',
    'LERC, lossless': 'LERC, lossless',
    'The terrain is generated in the module from integer noise, so the sizes are the same on every machine.':
        'Medan dihasilkan di dalam modul dari derau bilangan bulat, sehingga ukurannya sama di setiap mesin.',
    'smaller, within {budget}': 'lebih kecil, dalam batas {budget}',
    'smaller, lossless': 'lebih kecil, lossless',
    'largest error, measured': 'kesalahan terbesar, terukur',
    'Original relief': 'Relief asli',
    'Relief after LERC, {budget}': 'Relief setelah LERC, {budget}',
    'Where heights moved': 'Tempat ketinggian bergeser',
    'Where heights moved: clear is 0, full colour is {budget}':
        'Tempat ketinggian bergeser: bening berarti 0, warna penuh berarti {budget}',
    'Nothing moved: every bit is back': 'Tidak ada yang bergeser: setiap bit kembali',
    'Showing the original': 'Menampilkan aslinya',
    'Compare with the original': 'Bandingkan dengan aslinya',
    'Download the .lerc': 'Unduh .lerc',
    'all {count} heights decoded and compared': 'semua {count} ketinggian didekode dan dibandingkan',
    'within the budget': 'dalam margin kesalahan',
    'OVER THE BUDGET': 'MELEBIHI MARGIN KESALAHAN',
    'maxZError {value} in the blob': 'maxZError {value} di blob',
    'encoded in {encode} ms, decoded in {decode} ms': 'dienkode dalam {encode} ms, didekode dalam {decode} ms',
    'Compress the terrain to see how size and error trade off, budget by budget.':
        'Kompresi medan untuk melihat tarik-ulur antara ukuran dan kesalahan, margin demi margin.',
    'none: lossless': 'tidak ada: lossless',
    '0.5: exact for integers': '0,5: persis untuk bilangan bulat',
    'ArcGIS elevation services send each tile as a LERC blob. Open one to read its header without decoding: size, data type, bands, how many pixels hold a value, the value range and the error it was stored with. Then decode a band and draw it. Legacy Lerc1 tiles, the kind ArcGIS Terrain 3D serves, open too.':
        'Layanan elevasi ArcGIS mengirim setiap petak sebagai blob LERC. Buka salah satunya untuk membaca header blob tersebut tanpa mendekode: ukuran, tipe data, band, berapa banyak piksel yang memiliki nilai, rentang nilai, dan margin kesalahan saat disimpan. Lalu dekode sebuah band dan gambarlah. Petak Lerc1 lama, jenis yang disajikan ArcGIS Terrain 3D, juga dapat dibuka.',
    'Open your own .lerc': 'Buka .lerc Anda sendiri',
    "The sample is written by the module: the lowland from the first app as an island, the sea below 56 m left out through LERC's validity mask. Your own file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded.":
        'Sampel ditulis oleh modul: dataran rendah dari aplikasi pertama sebagai sebuah pulau, dengan laut di bawah 56 m dikecualikan melalui masker validitas LERC. File Anda sendiri tetap di tab ini: file dipasang ke sistem file dalam memori milik modul dan tidak pernah diunggah.',
    BAND: 'BAND',
    codec: 'codec',
    '{count} value per pixel': '{count} nilai per piksel',
    '{count} values per pixel': '{count} nilai per piksel',
    pixels: 'piksel',
    '{count} band': '{count} band',
    '{count} bands': '{count} band',
    'of pixels hold a value': 'piksel yang memiliki nilai',
    'error it was stored with': 'margin kesalahan saat disimpan',
    'Band {band}: dark at {low}, light at {high}': 'Band {band}: gelap pada {low}, terang pada {high}',
    'hatched where there is no value': 'diarsir di bagian tanpa nilai',
    'header: values {low} to {high}': 'header: nilai {low} hingga {high}',
    'no mask': 'tanpa masker',
    'one validity mask': 'satu masker validitas',
    '{count} validity masks': '{count} masker validitas',
    'blob {size} B': 'blob {size} B',
    'band {band} decoded in {ms} ms, {count} value': 'band {band} didekode dalam {ms} ms, {count} nilai',
    'band {band} decoded in {ms} ms, {count} values': 'band {band} didekode dalam {ms} ms, {count} nilai',
    'Open the sample, or a .lerc tile of your own, to read its header and draw a band.':
        'Buka sampel, atau petak .lerc Anda sendiri, untuk membaca header dan menggambar sebuah band.',
    'Terrain heights, in metres': 'Ketinggian medan, dalam meter',
    'Air temperature, read to 0.01 °C': 'Suhu udara, dibaca hingga 0,01 °C',
    'Land-cover classes, whole numbers 0 to 8': 'Kelas tutupan lahan, bilangan bulat 0 hingga 8',
    'Random values between 0 and 1': 'Nilai acak antara 0 dan 1',
    'This browser has no CompressionStream, so there is no gzip to compare with.':
        'Browser ini tidak memiliki CompressionStream, jadi tidak ada gzip sebagai pembanding.',
    'Lossless, LERC is {share} smaller than gzip.': 'Secara lossless, LERC {share} lebih kecil daripada gzip.',
    'Lossless, gzip is {share} smaller than LERC: long runs of the same whole number are what gzip does best.':
        'Secara lossless, gzip {share} lebih kecil daripada LERC: deretan panjang bilangan bulat yang sama adalah keunggulan gzip.',
    'Within {within}, the largest error measured was {error}: LERC found the {steps} steps in the data and stored those.':
        'Dalam batas {within}, kesalahan terbesar yang terukur adalah {error}: LERC menemukan langkah sebesar {steps} dalam data dan menyimpan langkah tersebut.',
    'Within {within}, the largest error measured was {error}.':
        'Dalam batas {within}, kesalahan terbesar yang terukur adalah {error}.',
    "gzip sees a float32 raster as bytes; LERC sees the values. Four 512 × 512 rasters go through this browser's own gzip and through LERC, losslessly and within a stated tolerance. Terrain and measurements come out smaller with LERC; a map of whole-number classes is where gzip wins.":
        'gzip melihat raster float32 sebagai byte; LERC melihat nilainya. Empat raster 512 × 512 melewati gzip milik browser ini dan LERC, secara lossless dan dalam toleransi yang ditentukan. Medan dan hasil pengukuran menjadi lebih kecil dengan LERC; peta kelas bilangan bulat adalah tempat gzip menang.',
    'Compress all four': 'Kompresi keempatnya',
    "Each raster is 1,048,576 bytes of float32, generated in the module. The gzip bars come from this browser's CompressionStream and can differ a little between browsers; the LERC numbers are the same everywhere.":
        'Setiap raster berisi 1.048.576 byte float32, dihasilkan di dalam modul. Batang gzip berasal dari CompressionStream browser ini dan dapat sedikit berbeda antarbrowser; angka LERC sama di mana pun.',
    'gzip, lossless': 'gzip, lossless',
    'every blob was decoded again; the lossless ones came back bit for bit':
        'setiap blob didekode lagi; yang lossless kembali bit demi bit',
    'every blob was decoded again; the lossless ones came back WITH DIFFERENCES':
        'setiap blob didekode lagi; yang lossless kembali DENGAN PERBEDAAN',
    'Compress the four rasters to compare gzip and LERC on each.':
        'Kompresi keempat raster untuk membandingkan gzip dan LERC pada masing-masing.',
};
