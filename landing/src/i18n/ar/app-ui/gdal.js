// The gdal demo apps (src/apps/gdal.jsx, src/apps/gdal/shared.jsx, src/apps/gdal/converter.jsx, src/apps/gdal/terrain.jsx, src/apps/gdal/polygons.jsx) in Arabic, keyed by the English.
export default {
    'GDAL is MIT; this module also links GEOS and libiconv, which are LGPL:':
        'ترخيص GDAL هو MIT؛ وتربط هذه الوحدة أيضًا GEOS و libiconv، المرخّصتين بموجب LGPL:',
    'GEOS source': 'الكود المصدري لمكتبة GEOS',
    'libiconv source': 'الكود المصدري لمكتبة libiconv',
    'Keep the source CRS': 'الإبقاء على نظام الإحداثيات المصدر',
    'WGS 84, longitude and latitude': 'WGS 84، خط الطول وخط العرض',
    'Web Mercator, as web maps use': 'Web Mercator، كما تستخدمه خرائط الويب',
    'UTM zone of the data': 'منطقة UTM الخاصة بالبيانات',
    'Another CRS': 'نظام إحداثيات آخر',
    'no CRS': 'دون نظام إحداثيات',
    'custom CRS': 'نظام إحداثيات مخصص',
    'the data has no geometry to place in a UTM zone': 'لا تحتوي البيانات على أي هندسة لوضعها في منطقة UTM',
    'the data is not in longitude and latitude, so its UTM zone is unknown':
        'البيانات ليست بخطوط الطول والعرض، لذا منطقة UTM الخاصة بها غير معروفة',
    'No geometry to draw.': 'لا توجد هندسة لرسمها.',
    'The layers drawn': 'الطبقات المرسومة',
    layer: 'الطبقة',
    geometry: 'الهندسة',
    features: 'المعالم',
    fields: 'الحقول',
    'Drop a Shapefile (its parts or a zip), a GeoPackage, KML, GPX, GeoJSON, FlatGeobuf, DXF, CSV, an Excel or OpenDocument sheet, MapInfo TAB, GML, PMTiles or an Esri File Geodatabase, and take it away as another of them, in another coordinate system, filtered by a SQL condition. GDAL does what its ogr2ogr tool does, on this device; the file is never uploaded.':
        'يمكن إفلات ملف Shapefile (أجزائه أو ملف zip يضمها)، أو GeoPackage، أو KML، أو GPX، أو GeoJSON، أو FlatGeobuf، أو DXF، أو CSV، أو جدول Excel أو OpenDocument، أو MapInfo TAB، أو GML، أو PMTiles، أو Esri File Geodatabase، والحصول عليه بصيغة أخرى منها، بنظام إحداثيات آخر، مع تصفيته بشرط SQL. تفعل GDAL ما تفعله أداتها ogr2ogr، على هذا الجهاز؛ ولا يُرفع الملف أبدًا.',
    'Open your own files': 'فتح ملفاتك',
    'Or drop them here. Give a Shapefile all its parts (.shp, .shx, .dbf, .prj) or a zip of them. The sample is a GeoPackage the module writes: eight Turkish cities, the lines between some of them and two regions.':
        'أو يمكن إفلاتها هنا. ويحتاج ملف Shapefile إلى كل أجزائه (\u200e.shp و \u200e.shx و \u200e.dbf و \u200e.prj) أو إلى ملف zip يضمها. والمثال ملف GeoPackage تكتبه الوحدة: ثماني مدن تركية، والخطوط بين بعضها، ومنطقتان.',
    'WRITE AS': 'الكتابة بصيغة',
    'COORDINATE SYSTEM': 'نظام الإحداثيات',
    'CRS AS EPSG:CODE, WKT OR PROJ': 'نظام الإحداثيات بصيغة EPSG:CODE أو WKT أو PROJ',
    LAYERS: 'الطبقات',
    'All {count} layers': 'كل الطبقات ({count})',
    'ONLY FEATURES WHERE (OPTIONAL SQL)': 'المعالم التي تحقق الشرط فقط (SQL اختياري)',
    'The condition applies to every layer written, so each needs the fields it names; pick one layer otherwise.':
        'ينطبق الشرط على كل طبقة تُكتب، لذا تحتاج كل منها إلى الحقول التي يذكرها؛ وإلا فيُرجى اختيار طبقة واحدة.',
    Convert: 'التحويل',
    '{count} files zipped': {
        zero: '{count} ملف في ملف zip',
        one: 'ملف واحد ({count}) في ملف zip',
        two: 'ملفان ({count}) في ملف zip',
        few: '{count} ملفات في ملف zip',
        many: '{count} ملفًا في ملف zip',
        other: '{count} ملف في ملف zip',
    },
    Download: 'تنزيل',
    "Drawn in WGS 84 from GDAL's own GeoJSON output, at most {count} features a layer. Formats this page registered: {formats}.": {
        zero:
            'رُسمت بنظام WGS 84 من ناتج GeoJSON الذي تكتبه GDAL نفسها، بحد أقصى للمعالم في كل طبقة قدره {count}. الصيغ التي سجّلتها هذه الصفحة: {formats}.',
        one:
            'رُسمت بنظام WGS 84 من ناتج GeoJSON الذي تكتبه GDAL نفسها، بحد أقصى للمعالم في كل طبقة قدره {count}. الصيغ التي سجّلتها هذه الصفحة: {formats}.',
        two:
            'رُسمت بنظام WGS 84 من ناتج GeoJSON الذي تكتبه GDAL نفسها، بحد أقصى للمعالم في كل طبقة قدره {count}. الصيغ التي سجّلتها هذه الصفحة: {formats}.',
        few:
            'رُسمت بنظام WGS 84 من ناتج GeoJSON الذي تكتبه GDAL نفسها، بحد أقصى للمعالم في كل طبقة قدره {count}. الصيغ التي سجّلتها هذه الصفحة: {formats}.',
        many:
            'رُسمت بنظام WGS 84 من ناتج GeoJSON الذي تكتبه GDAL نفسها، بحد أقصى للمعالم في كل طبقة قدره {count}. الصيغ التي سجّلتها هذه الصفحة: {formats}.',
        other:
            'رُسمت بنظام WGS 84 من ناتج GeoJSON الذي تكتبه GDAL نفسها، بحد أقصى للمعالم في كل طبقة قدره {count}. الصيغ التي سجّلتها هذه الصفحة: {formats}.',
    },
    'Open the sample or a file of your own to see its layers, then convert it.':
        'يمكن فتح المثال أو ملف خاص بك لرؤية طبقاته، ثم تحويله.',
    'Colour relief': 'التضاريس الملوّنة',
    Hillshade: 'التظليل التضاريسي',
    Slope: 'الانحدار',
    Aspect: 'اتجاه المنحدر',
    Roughness: 'الوعورة',
    'Height coloured from green lowlands to white peaks, then shaded by a hillshade.':
        'الارتفاع ملوّنًا من الأراضي المنخفضة الخضراء إلى القمم البيضاء، ثم مظللًا بالتظليل التضاريسي.',
    'gdaldem hillshade: grey levels for the light falling on each cell from the chosen direction.':
        'gdaldem hillshade: درجات رمادية للضوء الساقط على كل خلية من الاتجاه المختار.',
    'gdaldem slope in degrees, from white (flat) to dark red (steep).':
        'gdaldem slope بالدرجات، من الأبيض (مستوٍ) إلى الأحمر الداكن (شديد الانحدار).',
    'gdaldem aspect: the compass direction each slope faces, as a colour wheel.':
        'gdaldem aspect: اتجاه البوصلة الذي يواجهه كل منحدر، كعجلة ألوان.',
    'gdaldem roughness: the largest height difference between a cell and its eight neighbours.':
        'gdaldem roughness: أكبر فرق في الارتفاع بين خلية وجاراتها الثماني.',
    'gdaldem TPI: a cell against the mean of its neighbours; ridges are red, valleys blue.':
        'gdaldem TPI: الخلية مقارنةً بمتوسط جاراتها؛ الحواف الجبلية حمراء، والأودية زرقاء.',
    None: 'لا شيء',
    'a person, 2 m': 'شخص، 2\u00a0م',
    'a tower, 10 m': 'برج، 10\u00a0م',
    'a mast, 50 m': 'سارية، 50\u00a0م',
    "The module generates a 15 km landscape and GDAL analyses it in the page: the gdaldem products, contour lines at the interval you pick, and a viewshed from any point you click, with the Earth's curvature. Every product downloads as a georeferenced GeoTIFF.":
        'تولّد الوحدة تضاريس بعرض 15\u00a0كم، وتحللها GDAL داخل الصفحة: منتجات gdaldem، وخطوط الكنتور بالفاصل المختار، ونطاق الرؤية من أي نقطة يُنقر عليها، مع مراعاة انحناء الأرض. ويُنزَّل كل منتج كملف GeoTIFF مُسنَد جغرافيًا.',
    'Generate again': 'التوليد من جديد',
    'Generate the terrain': 'توليد التضاريس',
    'A different landscape': 'تضاريس مختلفة',
    Product: 'المنتج',
    'LIGHT FROM {angle}°': 'الضوء من \u200e{angle}°\u200e',
    'CONTOUR LINES EVERY': 'خطوط الكنتور كل',
    OBSERVER: 'المراقب',
    'Click the map to place the observer. The terrain is gradient noise from seed {seed}, 512 × 512 cells of 30 m placed in UTM zone 35N; it is not a real place.':
        'يمكن النقر على الخريطة لوضع المراقب. والتضاريس ضوضاء متدرجة (gradient noise) من البذرة {seed}، بحجم \u200e512 × 512 خلية طول كل منها 30\u00a0م، موضوعة في منطقة UTM \u200e35N؛ وليست مكانًا حقيقيًا.',
    'Download the elevation model': 'تنزيل نموذج الارتفاعات',
    'Download the {product}': 'تنزيل {product}',
    'The terrain; click to place an observer': 'التضاريس؛ يمكن النقر لوضع مراقب',
    elevation: 'الارتفاع',
    'contour lines, every {step} m': 'خطوط الكنتور، كل {step}\u00a0م',
    'contour lines': 'خطوط الكنتور',
    click: 'النقر',
    'of the ground is seen from {height} m': 'من الأرض يُرى من ارتفاع {height}\u00a0م',
    'the map for a viewshed': 'على الخريطة لحساب نطاق الرؤية',
    'render {ms} ms': 'الرسم {ms}\u00a0ms',
    'contours {ms} ms': 'الكنتور {ms}\u00a0ms',
    'viewshed {ms} ms': 'نطاق الرؤية {ms}\u00a0ms',
    'model {ms} ms': 'النموذج {ms}\u00a0ms',
    'Generate the terrain to see it shaded, measured and contoured.':
        'يمكن توليد التضاريس لرؤيتها مظللة ومقيسة ومرسومة بخطوط الكنتور.',
    'Keep every pixel': 'الإبقاء على كل بكسل',
    'Under 5 pixels': 'أقل من 5 بكسلات',
    'Under 20 pixels': 'أقل من 20 بكسلًا',
    'Under 80 pixels': 'أقل من 80 بكسلًا',
    'None: pixel edges': 'دون تبسيط: حواف البكسلات',
    '0.75 pixel': '0.75 بكسل',
    '1.5 pixels': '1.5 بكسل',
    '3 pixels': '3 بكسلات',
    'DXF for CAD': 'DXF لبرامج CAD',
    'Paint on the grid, or keep the sample. GDAL removes the specks below a size you pick, traces every region of ink into a polygon with its holes, simplifies the staircase edges and saves the result as GeoJSON, GeoPackage, Shapefile or DXF. The same calls turn classified satellite images and scanned maps into vector layers.':
        'يمكن الرسم على الشبكة، أو الإبقاء على المثال. تزيل GDAL البقع الأصغر من الحجم المختار، وتحوّل كل منطقة مرسومة إلى مضلع مع ثقوبه، وتبسّط الحواف المتدرجة، وتحفظ النتيجة بصيغة GeoJSON أو GeoPackage أو Shapefile أو DXF. والاستدعاءات نفسها تحوّل صور الأقمار الصناعية المصنفة والخرائط الممسوحة ضوئيًا إلى طبقات متجهية.',
    Brush: 'الفرشاة',
    Paint: 'الرسم',
    Erase: 'المحو',
    'SIZE {value}': 'الحجم {value}',
    'A 128 by 128 grid to paint on': 'شبكة \u200e128 × 128 للرسم عليها',
    Clear: 'المسح',
    'REMOVE SPECKS': 'إزالة البقع',
    'SIMPLIFY BY': 'التبسيط بمقدار',
    'Trace the polygons': 'استخراج المضلعات',
    'The traced polygons': 'المضلعات المستخرجة',
    polygons: {
        zero: 'مضلع',
        one: 'مضلع',
        two: 'مضلعان',
        few: 'مضلعات',
        many: 'مضلعًا',
        other: 'مضلع',
    },
    holes: {
        zero: 'ثقب',
        one: 'ثقب',
        two: 'ثقبان',
        few: 'ثقوب',
        many: 'ثقبًا',
        other: 'ثقب',
    },
    'areas in pixels: {list}': 'المساحات بالبكسل: {list}',
    'SAVE AS': 'الحفظ بصيغة',
    'Trace the polygons to see them drawn over the grid, with their areas.':
        'يمكن استخراج المضلعات لرؤيتها مرسومة فوق الشبكة، مع مساحاتها.',
};
