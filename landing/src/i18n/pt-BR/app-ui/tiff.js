// The tiff demo apps (src/apps/tiff.jsx) in Brazilian Portuguese, keyed by the English.
export default {
    '{compression}, predictor {predictor}': '{compression}, preditor {predictor}',
    '{width} × {height} tiles': 'blocos de {width} × {height}',
    '{count}-row strips': 'faixas de {count} px de altura',
    'codec not in this build': 'codec fora desta compilação',
    'Scans, faxes, 16-bit microscope images, float elevation models and camera TIFFs, every page with its tags. MDN lists Safari as the only browser that shows TIFF images by itself ([image file type guide]({url})); here libtiff decodes the file in the page, and greyscale data too deep for a screen is stretched to its own range.':
        'Digitalizações, faxes, imagens de microscópio de 16 bits, modelos de elevação em ponto flutuante e TIFFs de câmera, cada página com as tags dela. O MDN lista o Safari como o único navegador que mostra imagens TIFF sozinho ([guia de tipos de arquivo de imagem]({url})); aqui, a libtiff decodifica o arquivo na página, e dados em tons de cinza profundos demais para uma tela são esticados para o próprio intervalo deles.',
    'Open your own TIFF': 'Abrir um TIFF seu',
    "The sample is a four-page TIFF the module writes itself: a CCITT Group 4 letter, a JPEG photo, 12-bit cells in 16-bit ZSTD tiles and a float elevation model with no-data. Your own file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded.":
        'O exemplo é um TIFF de quatro páginas que o próprio módulo escreve: uma carta em CCITT Group 4, uma foto JPEG, células de 12 bits em blocos ZSTD de 16 bits e um modelo de elevação em ponto flutuante com valor sem dados. Seu arquivo fica nesta aba: ele é montado no sistema de arquivos em memória do módulo e nunca é enviado.',
    '{count} PAGE': '{count} PÁGINA',
    '{count} PAGES': '{count} PÁGINAS',
    'FIRST {count} SHOWN': 'MOSTRANDO AS PRIMEIRAS {count}',
    'Page {number} cannot be drawn': 'A página {number} não pode ser desenhada',
    'Page {number}': 'Página {number}',
    PAGE: 'PÁGINA',
    'page {number} of {count}': 'página {number} de {count}',
    'Page {number} of {name}': 'Página {number} de {name}',
    'drawing the page…': 'desenhando a página…',
    'Stretch between the lowest and highest sample': 'Esticar entre a menor e a maior amostra',
    'samples from {low} to {high} spread over black to white':
        'amostras de {low} a {high} distribuídas do preto ao branco',
    'no-data ({value}) is transparent': 'o valor sem dados ({value}) fica transparente',
    'drawn by TIFFRGBAImage, {width} × {height} on screen': 'desenhada pelo TIFFRGBAImage, {width} × {height} na tela',
    'Download this page as PNG': 'Baixar esta página como PNG',
    'ALL TAGS': 'TODAS AS TAGS',
    'Open the sample, or a TIFF of your own, to see its pages and tags.':
        'Abra o exemplo, ou um TIFF seu, para ver as páginas e as tags dele.',
    "Otsu's, per page": 'Otsu, por página',
    Uncompressed: 'Sem compressão',
    "Photograph a few pages, or use the two sample photos, and get one multi-page TIFF: each page is turned black and white with Otsu's threshold, then stored with CCITT Group 4, the coding of Group 4 fax. The two sample A4 pages take 19.6 KB in all, and nothing leaves this tab.":
        'Fotografe algumas páginas, ou use as duas fotos de exemplo, e receba um único TIFF de várias páginas: cada página vira preto e branco com o limiar de Otsu e depois é guardada com CCITT Group 4, a codificação do fax Group 4. As duas páginas A4 de exemplo ocupam 19,6 KB no total, e nada sai desta aba.',
    THRESHOLD: 'LIMIAR',
    'RESOLUTION TAG': 'TAG DE RESOLUÇÃO',
    'Archive the sample pages': 'Arquivar as páginas de exemplo',
    'Use your photos': 'Usar suas fotos',
    'Your photos are decoded by this browser, scaled to at most {count} pixel on the longer side and never uploaded. Flat, evenly lit pages work best: there is no perspective correction.':
        'Suas fotos são decodificadas por este navegador, reduzidas a no máximo {count} pixel no lado maior e nunca enviadas. Páginas planas e com iluminação uniforme funcionam melhor: não há correção de perspectiva.',
    'Your photos are decoded by this browser, scaled to at most {count} pixels on the longer side and never uploaded. Flat, evenly lit pages work best: there is no perspective correction.':
        'Suas fotos são decodificadas por este navegador, reduzidas a no máximo {count} pixels no lado maior e nunca enviadas. Páginas planas e com iluminação uniforme funcionam melhor: não há correção de perspectiva.',
    '{count} page, CCITT Group 4': '{count} página, CCITT Group 4',
    '{count} pages, CCITT Group 4': '{count} páginas, CCITT Group 4',
    'smaller than the same pages uncompressed': 'menor que as mesmas páginas sem compressão',
    'smaller than your photo files': 'menor que os seus arquivos de foto',
    'Archived page {number}': 'Página arquivada {number}',
    'cut {value}': 'corte {value}',
    '{share} black': '{share} preto',
    'PAGE 1 AS A ONE-PAGE TIFF, BY CODEC': 'PÁGINA 1 COMO TIFF DE UMA PÁGINA, POR CODEC',
    'Smallest for this page: {codec}. CCITT Group 3 and 4 are in the TIFF 6.0 specification; Deflate and ZSTD came later as extensions, so older TIFF readers may not open them.':
        'O menor para esta página: {codec}. CCITT Group 3 e 4 estão na especificação TIFF 6.0; Deflate e ZSTD vieram depois como extensões, então leitores de TIFF mais antigos podem não abri-los.',
    "Threshold: Otsu's method, chosen per page.": 'Limiar: método de Otsu, escolhido por página.',
    'Threshold: the same fixed value on every page.': 'Limiar: o mesmo valor fixo em todas as páginas.',
    'Archive the sample pages, or your own photos, to see each page in black and white and what each codec makes of it.':
        'Arquive as páginas de exemplo, ou suas próprias fotos, para ver cada página em preto e branco e o que cada codec faz com ela.',
    'Fluorescent cells, 12-bit in 16-bit samples': 'Células fluorescentes, 12 bits em amostras de 16 bits',
    'LZW + horizontal predictor': 'LZW + preditor horizontal',
    'Deflate + horizontal predictor': 'Deflate + preditor horizontal',
    'ZSTD + horizontal predictor': 'ZSTD + preditor horizontal',
    'LERC, exact': 'LERC, exato',
    'LERC, error up to 8': 'LERC, erro de até 8',
    'Elevation in metres, 32-bit float': 'Elevação em metros, float de 32 bits',
    'LZW + floating-point predictor': 'LZW + preditor de ponto flutuante',
    'Deflate + floating-point predictor': 'Deflate + preditor de ponto flutuante',
    'ZSTD + floating-point predictor': 'ZSTD + preditor de ponto flutuante',
    'LERC, error up to 0.1 m': 'LERC, erro de até 0,1 m',
    'LERC, error up to 1 m': 'LERC, erro de até 1 m',
    'max error {value}': 'erro máximo {value}',
    'There is no best TIFF codec for scientific rasters, only a best one for each dataset. The module writes one raster with every codec in this build, reads each file back and compares every sample: here the floating-point predictor makes the elevation model 40% smaller with Deflate, while the horizontal predictor makes the noisy cells bigger.':
        'Não existe um melhor codec TIFF para rasters científicos, só um melhor para cada conjunto de dados. O módulo escreve um raster com cada codec desta compilação, lê cada arquivo de volta e compara cada amostra: aqui, o preditor de ponto flutuante deixa o modelo de elevação 40% menor com Deflate, enquanto o preditor horizontal deixa as células ruidosas maiores.',
    'RASTER, 512 × 512': 'RASTER, 512 × 512',
    'Compress it every way': 'Comprimir de todas as formas',
    "Both rasters are generated in the module, so the sizes are the same on every machine. These are this data's sizes; other data will rank the codecs differently, and the same calls measure it. LERC can keep every sample, or trade a bounded error for size.":
        'Os dois rasters são gerados no módulo, então os tamanhos são os mesmos em qualquer máquina. Estes são os tamanhos destes dados; outros dados vão classificar os codecs de outro jeito, e as mesmas chamadas os medem. O LERC pode manter cada amostra, ou trocar um erro limitado por tamanho.',
    'smaller and exact: {codec}': 'menor e exato: {codec}',
    'raw, {bits}-bit {format}, {low} to {high}': 'bruto, {format} de {bits} bits, de {low} a {high}',
    'Every file was read back with libtiff and compared with the original, sample by sample. Sizes include the TIFF directory.':
        'Cada arquivo foi lido de volta com a libtiff e comparado com o original, amostra por amostra. Os tamanhos incluem o diretório TIFF.',
    'Pick a raster and compress it with every codec, to see sizes and which ones keep every sample.':
        'Escolha um raster e comprima-o com cada codec, para ver os tamanhos e quais deles mantêm cada amostra.',
};
