// The lerc demo apps (src/apps/lerc.jsx) in Brazilian Portuguese, keyed by the English.
export default {
    'Mountains, 30 m cells (15 km)': 'Montanhas, células de 30 m (15 km)',
    'Lowland, 2 m cells (1 km)': 'Planície, células de 2 m (1 km)',
    "LERC stores a raster so that no value moves by more than the error you choose. Here a 512 × 512 elevation model is encoded at six budgets, from lossless to 5 m, then every height is decoded and compared with the original. Esri's own lerc package on npm and loaders.gl only decode it; this is Esri's C++ library, compiled by crossbind, encoding in your tab.":
        'O LERC guarda um raster de modo que nenhum valor se mova mais do que o erro que você escolhe. Aqui, um modelo de elevação de 512 × 512 é codificado com seis tolerâncias, de sem perdas a 5 m, e então cada altura é decodificada e comparada com a original. O próprio pacote lerc da Esri no npm e o loaders.gl só o decodificam; esta é a biblioteca C++ da Esri, compilada pelo crossbind, codificando na sua aba.',
    TERRAIN: 'TERRENO',
    'Compress at every budget': 'Comprimir com cada tolerância',
    'PICK A BUDGET': 'ESCOLHA UMA TOLERÂNCIA',
    'float32, as stored in memory': 'float32, como fica na memória',
    'gzip in this browser (lossless)': 'gzip neste navegador (sem perdas)',
    'LERC within {budget}': 'LERC com tolerância de {budget}',
    'LERC, lossless': 'LERC, sem perdas',
    'The terrain is generated in the module from integer noise, so the sizes are the same on every machine.':
        'O terreno é gerado no módulo a partir de ruído inteiro, então os tamanhos são os mesmos em qualquer máquina.',
    'smaller, within {budget}': 'menor, com tolerância de {budget}',
    'smaller, lossless': 'menor, sem perdas',
    'largest error, measured': 'maior erro, medido',
    'Original relief': 'Relevo original',
    'Relief after LERC, {budget}': 'Relevo depois do LERC, {budget}',
    'Where heights moved': 'Onde as alturas mudaram',
    'Where heights moved: clear is 0, full colour is {budget}':
        'Onde as alturas mudaram: transparente é 0, cor plena é {budget}',
    'Nothing moved: every bit is back': 'Nada mudou: cada bit voltou',
    'Showing the original': 'Mostrando o original',
    'Compare with the original': 'Comparar com o original',
    'Download the .lerc': 'Baixar o .lerc',
    'all {count} heights decoded and compared': 'todas as {count} alturas decodificadas e comparadas',
    'within the budget': 'dentro da tolerância',
    'OVER THE BUDGET': 'ACIMA DA TOLERÂNCIA',
    'maxZError {value} in the blob': 'maxZError {value} no blob',
    'encoded in {encode} ms, decoded in {decode} ms': 'codificado em {encode} ms, decodificado em {decode} ms',
    'Compress the terrain to see how size and error trade off, budget by budget.':
        'Comprima o terreno para ver como tamanho e erro se compensam, tolerância por tolerância.',
    'none: lossless': 'nenhuma: sem perdas',
    '0.5: exact for integers': '0,5: exato para inteiros',
    'ArcGIS elevation services send each tile as a LERC blob. Open one to read its header without decoding: size, data type, bands, how many pixels hold a value, the value range and the error it was stored with. Then decode a band and draw it. Legacy Lerc1 tiles, the kind ArcGIS Terrain 3D serves, open too.':
        'Os serviços de elevação do ArcGIS enviam cada bloco como um blob LERC. Abra um para ler o cabeçalho dele sem decodificar: tamanho, tipo de dado, bandas, quantos pixels têm valor, o intervalo de valores e o erro com que ele foi guardado. Depois decodifique uma banda e desenhe-a. Blocos Lerc1 legados, do tipo que o ArcGIS Terrain 3D serve, também abrem.',
    'Open your own .lerc': 'Abrir um .lerc seu',
    "The sample is written by the module: the lowland from the first app as an island, the sea below 56 m left out through LERC's validity mask. Your own file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded.":
        'O exemplo é escrito pelo módulo: a planície do primeiro app como uma ilha, com o mar abaixo de 56 m deixado de fora pela máscara de validade do LERC. Seu arquivo fica nesta aba: ele é montado no sistema de arquivos em memória do módulo e nunca é enviado.',
    BAND: 'BANDA',
    codec: 'codec',
    '{count} value per pixel': '{count} valor por pixel',
    '{count} values per pixel': '{count} valores por pixel',
    pixels: 'pixels',
    '{count} band': '{count} banda',
    '{count} bands': '{count} bandas',
    'of pixels hold a value': 'dos pixels têm valor',
    'error it was stored with': 'erro com que foi guardado',
    'Band {band}: dark at {low}, light at {high}': 'Banda {band}: escuro em {low}, claro em {high}',
    'hatched where there is no value': 'hachurado onde não há valor',
    'header: values {low} to {high}': 'cabeçalho: valores de {low} a {high}',
    'no mask': 'sem máscara',
    'one validity mask': 'uma máscara de validade',
    '{count} validity masks': '{count} máscaras de validade',
    'blob {size} B': 'blob {size} B',
    'band {band} decoded in {ms} ms, {count} value': 'banda {band} decodificada em {ms} ms, {count} valor',
    'band {band} decoded in {ms} ms, {count} values': 'banda {band} decodificada em {ms} ms, {count} valores',
    'Open the sample, or a .lerc tile of your own, to read its header and draw a band.':
        'Abra o exemplo, ou um bloco .lerc seu, para ler o cabeçalho dele e desenhar uma banda.',
    'Terrain heights, in metres': 'Alturas de terreno, em metros',
    'Air temperature, read to 0.01 °C': 'Temperatura do ar, lida com precisão de 0,01 °C',
    'Land-cover classes, whole numbers 0 to 8': 'Classes de cobertura do solo, números inteiros de 0 a 8',
    'Random values between 0 and 1': 'Valores aleatórios entre 0 e 1',
    'This browser has no CompressionStream, so there is no gzip to compare with.':
        'Este navegador não tem CompressionStream, então não há gzip para comparar.',
    'Lossless, LERC is {share} smaller than gzip.': 'Sem perdas, o LERC fica {share} menor que o gzip.',
    'Lossless, gzip is {share} smaller than LERC: long runs of the same whole number are what gzip does best.':
        'Sem perdas, o gzip fica {share} menor que o LERC: longas sequências do mesmo número inteiro são o que o gzip faz de melhor.',
    'Within {within}, the largest error measured was {error}: LERC found the {steps} steps in the data and stored those.':
        'Com tolerância de {within}, o maior erro medido foi {error}: o LERC encontrou os degraus de {steps} nos dados e guardou esses degraus.',
    'Within {within}, the largest error measured was {error}.':
        'Com tolerância de {within}, o maior erro medido foi {error}.',
    "gzip sees a float32 raster as bytes; LERC sees the values. Four 512 × 512 rasters go through this browser's own gzip and through LERC, losslessly and within a stated tolerance. Terrain and measurements come out smaller with LERC; a map of whole-number classes is where gzip wins.":
        'O gzip vê um raster float32 como bytes; o LERC vê os valores. Quatro rasters de 512 × 512 passam pelo próprio gzip deste navegador e pelo LERC, sem perdas e dentro de uma tolerância definida. Terreno e medições saem menores com o LERC; um mapa de classes de números inteiros é onde o gzip vence.',
    'Compress all four': 'Comprimir os quatro',
    "Each raster is 1,048,576 bytes of float32, generated in the module. The gzip bars come from this browser's CompressionStream and can differ a little between browsers; the LERC numbers are the same everywhere.":
        'Cada raster tem 1.048.576 bytes de float32, gerados no módulo. As barras do gzip vêm do CompressionStream deste navegador e podem variar um pouco entre navegadores; os números do LERC são os mesmos em todo lugar.',
    'gzip, lossless': 'gzip, sem perdas',
    'every blob was decoded again; the lossless ones came back bit for bit':
        'cada blob foi decodificado de novo; os sem perdas voltaram idênticos bit a bit',
    'every blob was decoded again; the lossless ones came back WITH DIFFERENCES':
        'cada blob foi decodificado de novo; os sem perdas voltaram COM DIFERENÇAS',
    'Compress the four rasters to compare gzip and LERC on each.':
        'Comprima os quatro rasters para comparar o gzip e o LERC em cada um.',
};
