// The lerc demo apps (src/apps/lerc.jsx) in Japanese, keyed by the English.
export default {
    'Mountains, 30 m cells (15 km)': '山地、30 m のセル（15 km）',
    'Lowland, 2 m cells (1 km)': '低地、2 m のセル（1 km）',
    "LERC stores a raster so that no value moves by more than the error you choose. Here a 512 × 512 elevation model is encoded at six budgets, from lossless to 5 m, then every height is decoded and compared with the original. Esri's own lerc package on npm and loaders.gl only decode it; this is Esri's C++ library, compiled by crossbind, encoding in your tab.":
        'LERC は、どの値も選んだ誤差を超えて変わらないようにラスターを保存します。ここでは 512 × 512 の標高モデルを、可逆から 5 m までの 6 つの許容誤差でエンコードし、すべての標高をデコードして元と比較します。npm にある Esri 自身の lerc パッケージと loaders.gl はデコードしかできません。これは crossbind でコンパイルした Esri の C++ ライブラリで、このタブの中でエンコードしています。',
    TERRAIN: '地形',
    'Compress at every budget': 'すべての許容誤差で圧縮',
    'PICK A BUDGET': '許容誤差を選ぶ',
    'float32, as stored in memory': 'float32（メモリ上の形のまま）',
    'gzip in this browser (lossless)': 'このブラウザーの gzip（可逆）',
    'LERC within {budget}': 'LERC（誤差 {budget} 以内）',
    'LERC, lossless': 'LERC（可逆）',
    'The terrain is generated in the module from integer noise, so the sizes are the same on every machine.':
        '地形はモジュールの中で整数のノイズから生成するので、サイズはどのマシンでも同じです。',
    'smaller, within {budget}': '縮小（誤差 {budget} 以内）',
    'smaller, lossless': '縮小（可逆）',
    'largest error, measured': '実測した最大の誤差',
    'Original relief': '元の起伏',
    'Relief after LERC, {budget}': 'LERC 後の起伏（{budget}）',
    'Where heights moved': '標高が変わった場所',
    'Where heights moved: clear is 0, full colour is {budget}': '標高が変わった場所：透明は 0、最も濃い色は {budget}',
    'Nothing moved: every bit is back': '変化なし：すべてのビットが元どおり',
    'Showing the original': '元の画像を表示中',
    'Compare with the original': '元と比較',
    'Download the .lerc': '.lerc をダウンロード',
    'all {count} heights decoded and compared': '全 {count} 個の標高をデコードして比較',
    'within the budget': '許容誤差以内',
    'OVER THE BUDGET': '許容誤差を超過',
    'maxZError {value} in the blob': 'blob 内の maxZError は {value}',
    'encoded in {encode} ms, decoded in {decode} ms': 'エンコード {encode} ms、デコード {decode} ms',
    'Compress the terrain to see how size and error trade off, budget by budget.':
        '地形を圧縮すると、許容誤差ごとにサイズと誤差のトレードオフがわかります。',
    'none: lossless': 'なし：可逆',
    '0.5: exact for integers': '0.5：整数なら正確',
    'ArcGIS elevation services send each tile as a LERC blob. Open one to read its header without decoding: size, data type, bands, how many pixels hold a value, the value range and the error it was stored with. Then decode a band and draw it. Legacy Lerc1 tiles, the kind ArcGIS Terrain 3D serves, open too.':
        'ArcGIS の標高サービスは、各タイルを LERC の blob として送ります。blob を開くと、デコードせずにヘッダーを読みます：サイズ、データ型、バンド、値を持つピクセルの数、値の範囲、保存時の誤差。続いてバンドをデコードして描きます。ArcGIS Terrain 3D が配信するような従来の Lerc1 のタイルも開けます。',
    'Open your own .lerc': '手元の .lerc を開く',
    "The sample is written by the module: the lowland from the first app as an island, the sea below 56 m left out through LERC's validity mask. Your own file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded.":
        'サンプルはモジュールが書き出したもので、最初のアプリの低地を島にし、56 m より低い海を LERC の有効マスクで除外しています。手元のファイルはこのタブの中にとどまります。モジュールのメモリ上のファイルシステムにマウントされ、アップロードされることはありません。',
    BAND: 'バンド',
    codec: 'コーデック',
    '{count} value per pixel': '1 ピクセルあたり {count} 個の値',
    '{count} values per pixel': '1 ピクセルあたり {count} 個の値',
    pixels: 'ピクセル',
    '{count} band': '{count} 個のバンド',
    '{count} bands': '{count} 個のバンド',
    'of pixels hold a value': '値を持つピクセルの割合',
    'error it was stored with': '保存時の誤差',
    'Band {band}: dark at {low}, light at {high}': 'バンド {band}：{low} で暗く、{high} で明るく',
    'hatched where there is no value': '値のない部分は斜線',
    'header: values {low} to {high}': 'ヘッダー：値は {low}～{high}',
    'no mask': 'マスクなし',
    'one validity mask': '1 個の有効マスク',
    '{count} validity masks': '{count} 個の有効マスク',
    'blob {size} B': 'blob {size} B',
    'band {band} decoded in {ms} ms, {count} value': 'バンド {band} を {ms} ms でデコード、{count} 個の値',
    'band {band} decoded in {ms} ms, {count} values': 'バンド {band} を {ms} ms でデコード、{count} 個の値',
    'Open the sample, or a .lerc tile of your own, to read its header and draw a band.':
        'サンプルか手元の .lerc タイルを開くと、ヘッダーを読んでバンドを描きます。',
    'Terrain heights, in metres': '地形の標高（メートル）',
    'Air temperature, read to 0.01 °C': '気温（0.01 °C 単位）',
    'Land-cover classes, whole numbers 0 to 8': '土地被覆の分類（0～8 の整数）',
    'Random values between 0 and 1': '0 から 1 のランダムな値',
    'This browser has no CompressionStream, so there is no gzip to compare with.':
        'このブラウザーには CompressionStream がないので、比較する gzip がありません。',
    'Lossless, LERC is {share} smaller than gzip.': '可逆では、LERC は gzip より {share} 小さくなります。',
    'Lossless, gzip is {share} smaller than LERC: long runs of the same whole number are what gzip does best.':
        '可逆では、gzip は LERC より {share} 小さくなります。同じ整数が長く続くデータは gzip の最も得意とするところです。',
    'Within {within}, the largest error measured was {error}: LERC found the {steps} steps in the data and stored those.':
        '誤差 {within} 以内で実測した最大の誤差は {error} でした。LERC はデータの {steps} 刻みを見つけ、それを保存しました。',
    'Within {within}, the largest error measured was {error}.': '誤差 {within} 以内で実測した最大の誤差は {error} でした。',
    "gzip sees a float32 raster as bytes; LERC sees the values. Four 512 × 512 rasters go through this browser's own gzip and through LERC, losslessly and within a stated tolerance. Terrain and measurements come out smaller with LERC; a map of whole-number classes is where gzip wins.":
        'gzip は float32 のラスターをバイト列として見ますが、LERC は値として見ます。512 × 512 のラスター 4 つを、このブラウザー自身の gzip と、LERC の可逆および指定した許容値以内の圧縮に通します。地形や測定値は LERC のほうが小さくなり、整数の分類図では gzip が勝ちます。',
    'Compress all four': '4 つすべてを圧縮',
    "Each raster is 1,048,576 bytes of float32, generated in the module. The gzip bars come from this browser's CompressionStream and can differ a little between browsers; the LERC numbers are the same everywhere.":
        '各ラスターは、モジュールの中で生成した 1,048,576 バイトの float32 です。gzip のバーはこのブラウザーの CompressionStream によるもので、ブラウザーによって少し異なることがあります。LERC の数値はどこでも同じです。',
    'gzip, lossless': 'gzip（可逆）',
    'every blob was decoded again; the lossless ones came back bit for bit':
        'すべての blob をデコードし直しました。可逆のものはビット単位で元どおりでした',
    'every blob was decoded again; the lossless ones came back WITH DIFFERENCES':
        'すべての blob をデコードし直しました。可逆のものに差異がありました',
    'Compress the four rasters to compare gzip and LERC on each.': '4 つのラスターを圧縮すると、それぞれで gzip と LERC を比較できます。',
};
