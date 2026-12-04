// The webp demo apps (src/apps/webp.jsx) in Indonesian, keyed by the English.
export default {
    lossy: 'lossy',
    mixed: 'campuran',
    '{name} is not an image this browser can open.': '{name} bukan gambar yang dapat dibuka browser ini.',
    'The decoded WebP': 'WebP yang didekode',
    'The original': 'Gambar asli',
    ORIGINAL: 'ASLI',
    'Move the divider between the original and the WebP': 'Geser pembatas antara gambar asli dan WebP',
    Zoom: 'Perbesar',
    Fit: 'Paskan',
    'quality {quality}: {bytes} bytes, {psnr} dB': 'kualitas {quality}: {bytes} byte, {psnr} dB',
    'bytes, {low} to {high}': 'byte, {low} hingga {high}',
    'PSNR, {low} to {high} dB': 'PSNR, {low} hingga {high} dB',
    'Every point is a lossy encode of this image with the same preset and method. Where the curve flattens, more bytes buy little PSNR.':
        'Setiap titik adalah enkode lossy gambar ini dengan preset dan metode yang sama. Saat kurva melandai, tambahan byte hanya menambah sedikit PSNR.',
    Photo: 'Foto',
    Picture: 'Gambar',
    Drawing: 'Ilustrasi',
    Icon: 'Ikon',
    'the test card': 'kartu uji',
    'Encode the test card or your own image with libwebp {version}, then compare the result with the original next to its size, PSNR and SSIM. A canvas can only be given a type and a quality, and Safari cannot encode WebP from a canvas at all ([caniuse]({url})). Here you also get lossless, near-lossless, content presets, effort and sharp YUV.':
        'Enkode kartu uji atau gambar Anda sendiri dengan libwebp {version}, lalu bandingkan hasilnya dengan gambar asli, lengkap dengan ukuran, PSNR, dan SSIM. Canvas hanya dapat diberi jenis dan kualitas, dan Safari sama sekali tidak dapat mengenkode WebP dari canvas ([caniuse]({url})). Di sini Anda juga mendapatkan lossless, near-lossless, preset konten, upaya, dan sharp YUV.',
    'Encode the test card': 'Enkode kartu uji',
    'Open your own image': 'Buka gambar Anda sendiri',
    MODE: 'MODE',
    Lossy: 'Lossy',
    Lossless: 'Lossless',
    'Near-lossless': 'Near-lossless',
    PRESET: 'PRESET',
    METHOD: 'METODE',
    '{value} (default)': '{value} (default)',
    '{value} (slowest)': '{value} (paling lambat)',
    QUALITY: 'KUALITAS',
    EFFORT: 'UPAYA',
    'Higher keeps more detail and costs more bytes.':
        'Lebih tinggi mempertahankan lebih banyak detail dan memakan lebih banyak byte.',
    'Higher searches longer for a smaller file; the pixels stay the same.':
        'Lebih tinggi mencari lebih lama untuk file yang lebih kecil; pikselnya tetap sama.',
    'NEAR-LOSSLESS': 'NEAR-LOSSLESS',
    '0 lets libwebp adjust pixel values the most before the lossless pass; 100 is plain lossless.':
        '0 membiarkan libwebp menyesuaikan nilai piksel paling banyak sebelum tahap lossless; 100 adalah lossless biasa.',
    'Sharp YUV: slower colour conversion, crisper colour edges':
        'Sharp YUV: konversi warna lebih lambat, tepi warna lebih tajam',
    'The test card is generated in the module, so its numbers are the same in every browser. Your own image stays in this tab; one longer than {side} px on a side is scaled down first. After the first run, every change encodes again.':
        'Kartu uji dihasilkan di dalam modul, sehingga angkanya sama di setiap browser. Gambar Anda sendiri tetap di tab ini; gambar dengan sisi lebih dari {side} px diperkecil terlebih dahulu. Setelah eksekusi pertama, setiap perubahan memicu enkode ulang.',
    "smaller than this browser's PNG ({size})": 'lebih kecil daripada PNG browser ini ({size})',
    identical: 'identik',
    'Download the .webp': 'Unduh .webp',
    'Sweeping…': 'Memindai…',
    'Sweep lossy quality 0 to 100': 'Pindai kualitas lossy 0 hingga 100',
    '(the file: {size})': '(file: {size})',
    'encoded, decoded and measured in {ms} ms': 'dienkode, didekode, dan diukur dalam {ms} ms',
    'this browser cannot encode WebP from a canvas': 'browser ini tidak dapat mengenkode WebP dari canvas',
    "this browser's canvas.toBlob at quality {quality}: {size} B":
        'canvas.toBlob browser ini pada kualitas {quality}: {size} B',
    'Encode the test card or open an image to compare it with its WebP, side by side.':
        'Enkode kartu uji atau buka gambar untuk membandingkannya dengan versi WebP, berdampingan.',
    'The sticker {place}': 'Stiker {place}',
    'the sample': 'sampel',
    'WhatsApp asks for stickers that are WebP, exactly 512 × 512 and at most 100 KB, and recommends an 8 px white outline ([its sticker guide]({url})). libwebp crops the empty border, fits the rest into the square, keeps the transparency exact and finds the highest quality that stays under the budget.':
        'WhatsApp meminta stiker berformat WebP, tepat 512 × 512 dan paling besar 100 KB, serta menyarankan garis tepi putih 8 px ([panduan stiker WhatsApp]({url})). libwebp memotong tepi kosong, memaskan sisanya ke dalam persegi, mempertahankan transparansi secara persis, dan menemukan kualitas tertinggi yang tetap di bawah batas.',
    'Make the sample sticker': 'Buat stiker sampel',
    'Use your own picture': 'Gunakan gambar Anda sendiri',
    BUDGET: 'BATAS UKURAN',
    'White outline, 8 px': 'Garis tepi putih, 8 px',
    'The sample is a smiley drawn in the module on a transparent background. A PNG with transparency makes the best sticker; a photo becomes a framed square. Nothing is uploaded.':
        'Sampelnya adalah wajah tersenyum yang digambar di dalam modul pada latar transparan. PNG dengan transparansi menghasilkan stiker terbaik; foto menjadi persegi berbingkai. Tidak ada yang diunggah.',
    'ON LIGHT': 'DI LATAR TERANG',
    'ON DARK': 'DI LATAR GELAP',
    'fits {size}': 'muat dalam {size}',
    'over {size}, even at quality 0': 'lebih dari {size}, bahkan pada kualitas 0',
    'highest quality that fits': 'kualitas tertinggi yang muat',
    'the same 512 × 512 as PNG': '512 × 512 yang sama sebagai PNG',
    '{name}: art fitted to {width}×{height} on 512×512': '{name}: gambar dipaskan ke {width}×{height} pada 512×512',
    'tried {list}': 'dicoba {list}',
    'Make the sample sticker, or bring a PNG with transparency, to see it on light and dark chats.':
        'Buat stiker sampel, atau gunakan PNG dengan transparansi, untuk melihatnya di obrolan terang dan gelap.',
    '{name} does not start like a WebP file.': '{name} tidak diawali seperti file WebP.',
    '{name} is {width}×{height}; pick one under 4 megapixels, since every step copies the whole frame.':
        '{name} berukuran {width}×{height}; pilih yang di bawah 4 megapiksel, karena setiap langkah menyalin seluruh gambar.',
    'the test card at quality 75': 'kartu uji pada kualitas 75',
    "On a slow connection an image fills in from the top. libwebp's incremental decoder does this for WebP: give it the bytes that have arrived and it returns every row it can already finish. Play the download, or drag through the file byte by byte.":
        'Pada koneksi lambat, gambar terisi dari atas. Decoder inkremental libwebp melakukan hal ini untuk WebP: berikan byte yang sudah tiba, dan decoder mengembalikan setiap baris yang sudah dapat diselesaikannya. Putar unduhan, atau seret melintasi file byte demi byte.',
    'Stream the test card': 'Alirkan kartu uji',
    'Stream your own .webp': 'Alirkan .webp Anda sendiri',
    'BYTES RECEIVED': 'BYTE DITERIMA',
    'Play again': 'Putar lagi',
    'The sample is the WebP Studio test card at quality 75. Your own file is mounted in memory and stays in this tab. Animated files are not decoded incrementally.':
        'Sampelnya adalah kartu uji WebP Studio pada kualitas 75. File Anda sendiri dipasang di memori dan tetap di tab ini. File animasi tidak didekode secara inkremental.',
    'The rows decoded so far': 'Baris yang sudah didekode',
    'rows on screen': 'baris di layar',
    'of {size} B received': 'dari {size} B diterima',
    'before the first row': 'sebelum baris pertama',
    complete: 'selesai',
    '{size} B in, waiting for more': '{size} B masuk, menunggu sisanya',
    'the header gives the size within 30 bytes; a row appears once everything it depends on has arrived':
        'header memberi tahu ukuran dalam 30 byte pertama; sebuah baris muncul setelah semua yang dibutuhkannya tiba',
    'Stream the test card, or open a .webp of your own, to watch it decode as the bytes arrive.':
        'Alirkan kartu uji, atau buka .webp Anda sendiri, untuk melihatnya didekode saat byte tiba.',
};
