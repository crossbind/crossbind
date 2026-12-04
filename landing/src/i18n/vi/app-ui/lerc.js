// The lerc demo apps (src/apps/lerc.jsx) in Vietnamese, keyed by the English.
export default {
    'Mountains, 30 m cells (15 km)': 'Núi, ô 30 m (15 km)',
    'Lowland, 2 m cells (1 km)': 'Đồng bằng, ô 2 m (1 km)',
    "LERC stores a raster so that no value moves by more than the error you choose. Here a 512 × 512 elevation model is encoded at six budgets, from lossless to 5 m, then every height is decoded and compared with the original. Esri's own lerc package on npm and loaders.gl only decode it; this is Esri's C++ library, compiled by crossbind, encoding in your tab.":
        'LERC lưu một raster sao cho không giá trị nào lệch quá sai số bạn chọn. Ở đây một mô hình độ cao 512 × 512 được mã hóa ở sáu mức sai số cho phép, từ không mất dữ liệu đến 5 m, rồi mọi độ cao được giải mã và so sánh với bản gốc. Package lerc của chính Esri trên npm và loaders.gl chỉ giải mã nó; đây là thư viện C++ của Esri, được crossbind biên dịch, mã hóa ngay trong tab của bạn.',
    TERRAIN: 'ĐỊA HÌNH',
    'Compress at every budget': 'Nén ở mọi mức sai số',
    'PICK A BUDGET': 'CHỌN MỘT MỨC SAI SỐ',
    'float32, as stored in memory': 'float32, như được lưu trong bộ nhớ',
    'gzip in this browser (lossless)': 'gzip trong trình duyệt này (không mất dữ liệu)',
    'LERC within {budget}': 'LERC với sai số {budget}',
    'LERC, lossless': 'LERC, không mất dữ liệu',
    'The terrain is generated in the module from integer noise, so the sizes are the same on every machine.':
        'Địa hình được tạo trong module từ noise số nguyên, nên kích thước như nhau trên mọi máy.',
    'smaller, within {budget}': 'nhỏ hơn, với sai số {budget}',
    'smaller, lossless': 'nhỏ hơn, không mất dữ liệu',
    'largest error, measured': 'sai số lớn nhất, đã đo',
    'Original relief': 'Địa hình gốc',
    'Relief after LERC, {budget}': 'Địa hình sau LERC, {budget}',
    'Where heights moved': 'Nơi độ cao bị lệch',
    'Where heights moved: clear is 0, full colour is {budget}':
        'Nơi độ cao bị lệch: trong suốt là 0, màu đậm nhất là {budget}',
    'Nothing moved: every bit is back': 'Không có gì lệch: mọi bit đều được khôi phục',
    'Showing the original': 'Đang hiển thị bản gốc',
    'Compare with the original': 'So sánh với bản gốc',
    'Download the .lerc': 'Tải file .lerc về',
    'all {count} heights decoded and compared': 'cả {count} độ cao đã được giải mã và so sánh',
    'within the budget': 'trong mức sai số cho phép',
    'OVER THE BUDGET': 'VƯỢT MỨC SAI SỐ CHO PHÉP',
    'maxZError {value} in the blob': 'maxZError {value} trong blob',
    'encoded in {encode} ms, decoded in {decode} ms': 'mã hóa trong {encode} ms, giải mã trong {decode} ms',
    'Compress the terrain to see how size and error trade off, budget by budget.':
        'Nén địa hình để xem kích thước và sai số đánh đổi nhau thế nào, theo từng mức sai số.',
    'none: lossless': 'không: không mất dữ liệu',
    '0.5: exact for integers': '0,5: chính xác với số nguyên',
    'ArcGIS elevation services send each tile as a LERC blob. Open one to read its header without decoding: size, data type, bands, how many pixels hold a value, the value range and the error it was stored with. Then decode a band and draw it. Legacy Lerc1 tiles, the kind ArcGIS Terrain 3D serves, open too.':
        'Các dịch vụ độ cao của ArcGIS gửi mỗi tile dưới dạng một blob LERC. Hãy mở một blob để đọc header của nó mà không cần giải mã: kích thước, kiểu dữ liệu, band, bao nhiêu pixel có giá trị, khoảng giá trị và sai số mà nó được lưu. Sau đó giải mã một band và vẽ nó. Các tile Lerc1 cũ, loại mà ArcGIS Terrain 3D phục vụ, cũng mở được.',
    'Open your own .lerc': 'Mở file .lerc của bạn',
    "The sample is written by the module: the lowland from the first app as an island, the sea below 56 m left out through LERC's validity mask. Your own file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded.":
        'File mẫu do module ghi: vùng đồng bằng từ ứng dụng đầu tiên dưới dạng một hòn đảo, phần biển dưới 56 m bị loại ra qua mặt nạ hợp lệ (validity mask) của LERC. File của riêng bạn ở lại trong tab này: nó được mount vào hệ thống file trong bộ nhớ của module, không bao giờ được tải lên.',
    BAND: 'BAND',
    codec: 'codec',
    '{count} value per pixel': '{count} giá trị mỗi pixel',
    '{count} values per pixel': '{count} giá trị mỗi pixel',
    pixels: 'pixel',
    '{count} band': '{count} band',
    '{count} bands': '{count} band',
    'of pixels hold a value': 'số pixel có giá trị',
    'error it was stored with': 'sai số khi được lưu',
    'Band {band}: dark at {low}, light at {high}': 'Band {band}: tối ở {low}, sáng ở {high}',
    'hatched where there is no value': 'gạch chéo ở nơi không có giá trị',
    'header: values {low} to {high}': 'header: giá trị từ {low} đến {high}',
    'no mask': 'không có mặt nạ',
    'one validity mask': 'một mặt nạ hợp lệ',
    '{count} validity masks': '{count} mặt nạ hợp lệ',
    'blob {size} B': 'blob {size} B',
    'band {band} decoded in {ms} ms, {count} value': 'band {band} giải mã trong {ms} ms, {count} giá trị',
    'band {band} decoded in {ms} ms, {count} values': 'band {band} giải mã trong {ms} ms, {count} giá trị',
    'Open the sample, or a .lerc tile of your own, to read its header and draw a band.':
        'Mở file mẫu, hoặc một tile .lerc của bạn, để đọc header của nó và vẽ một band.',
    'Terrain heights, in metres': 'Độ cao địa hình, tính bằng mét',
    'Air temperature, read to 0.01 °C': 'Nhiệt độ không khí, đọc tới 0,01 °C',
    'Land-cover classes, whole numbers 0 to 8': 'Các lớp phủ mặt đất, số nguyên từ 0 đến 8',
    'Random values between 0 and 1': 'Giá trị ngẫu nhiên từ 0 đến 1',
    'This browser has no CompressionStream, so there is no gzip to compare with.':
        'Trình duyệt này không có CompressionStream, nên không có gzip để so sánh.',
    'Lossless, LERC is {share} smaller than gzip.': 'Không mất dữ liệu, LERC nhỏ hơn gzip {share}.',
    'Lossless, gzip is {share} smaller than LERC: long runs of the same whole number are what gzip does best.':
        'Không mất dữ liệu, gzip nhỏ hơn LERC {share}: những chuỗi dài cùng một số nguyên là thứ gzip làm tốt nhất.',
    'Within {within}, the largest error measured was {error}: LERC found the {steps} steps in the data and stored those.':
        'Với sai số {within}, sai số lớn nhất đo được là {error}: LERC đã tìm thấy các bước {steps} trong dữ liệu và lưu chúng.',
    'Within {within}, the largest error measured was {error}.':
        'Với sai số {within}, sai số lớn nhất đo được là {error}.',
    "gzip sees a float32 raster as bytes; LERC sees the values. Four 512 × 512 rasters go through this browser's own gzip and through LERC, losslessly and within a stated tolerance. Terrain and measurements come out smaller with LERC; a map of whole-number classes is where gzip wins.":
        'gzip nhìn một raster float32 như các byte; LERC nhìn thấy các giá trị. Bốn raster 512 × 512 đi qua gzip của chính trình duyệt này và qua LERC, không mất dữ liệu và với một dung sai đã nêu. Địa hình và các phép đo nhỏ hơn với LERC; một bản đồ các lớp số nguyên là nơi gzip thắng.',
    'Compress all four': 'Nén cả bốn',
    "Each raster is 1,048,576 bytes of float32, generated in the module. The gzip bars come from this browser's CompressionStream and can differ a little between browsers; the LERC numbers are the same everywhere.":
        'Mỗi raster là 1.048.576 byte float32, được tạo trong module. Các thanh gzip đến từ CompressionStream của trình duyệt này và có thể hơi khác nhau giữa các trình duyệt; các con số của LERC giống nhau ở mọi nơi.',
    'gzip, lossless': 'gzip, không mất dữ liệu',
    'every blob was decoded again; the lossless ones came back bit for bit':
        'mọi blob đều được giải mã lại; các blob không mất dữ liệu được khôi phục đúng từng bit',
    'every blob was decoded again; the lossless ones came back WITH DIFFERENCES':
        'mọi blob đều được giải mã lại; các blob không mất dữ liệu được khôi phục CÓ KHÁC BIỆT',
    'Compress the four rasters to compare gzip and LERC on each.':
        'Nén bốn raster để so sánh gzip và LERC trên từng raster.',
};
