// Four previously missed intents and four technical controls per language.
// This is a regression sample, not a distribution of real visitor queries.
export const questions = {
    en: [
        'How do I install SQLite?',
        'Which platforms does SQLite support?',
        'Which libraries support React Native?',
        'How can I keep files after refreshing the browser?',
    ],
    tr: [
        'SQLite nasıl kurulur?',
        'SQLite hangi platformları destekliyor?',
        'React Native için hangi kütüphaneler var?',
        'Tarayıcıyı yenilediğimde dosyaları nasıl saklayabilirim?',
    ],
    de: [
        'Wie installiere ich SQLite?',
        'Welche Plattformen unterstützt SQLite?',
        'Welche Bibliotheken unterstützen React Native?',
        'Wie bleiben Dateien nach dem Neuladen der Seite erhalten?',
    ],
    fr: [
        'Comment installer SQLite ?',
        'Quelles plateformes SQLite prend-il en charge ?',
        'Quelles bibliothèques prennent en charge React Native ?',
        'Comment conserver les fichiers après avoir rechargé la page ?',
    ],
    es: [
        '¿Cómo instalo SQLite?',
        '¿Qué plataformas admite SQLite?',
        '¿Qué bibliotecas son compatibles con React Native?',
        '¿Cómo puedo conservar los archivos al recargar la página?',
    ],
    it: [
        'Come si installa SQLite?',
        'Quali piattaforme supporta SQLite?',
        'Quali librerie supportano React Native?',
        'Come conservare i file dopo aver ricaricato la pagina?',
    ],
    'pt-BR': [
        'Como instalar o SQLite?',
        'Quais plataformas o SQLite suporta?',
        'Quais bibliotecas oferecem suporte ao React Native?',
        'Como manter os arquivos ao recarregar a página?',
    ],
    ru: [
        'Как установить SQLite?',
        'Какие платформы поддерживает SQLite?',
        'Какие библиотеки поддерживают React Native?',
        'Как сохранить файлы после перезагрузки страницы?',
    ],
    pl: [
        'Jak zainstalować SQLite?',
        'Jakie platformy obsługuje SQLite?',
        'Które biblioteki obsługują React Native?',
        'Jak zachować pliki po odświeżeniu strony?',
    ],
    id: [
        'Bagaimana cara menginstal SQLite?',
        'Platform apa saja yang didukung SQLite?',
        'Pustaka apa saja yang mendukung React Native?',
        'Bagaimana cara menyimpan berkas agar tidak hilang saat halaman dimuat ulang?',
    ],
    vi: [
        'Cách cài đặt SQLite?',
        'SQLite hỗ trợ những nền tảng nào?',
        'Những thư viện nào hỗ trợ React Native?',
        'Làm sao để giữ lại tệp sau khi tải lại trang?',
    ],
    ar: ['كيف أثبت SQLite؟', 'ما المنصات التي يدعمها SQLite؟', 'ما المكتبات التي تدعم React Native؟', 'كيف أحتفظ بالملفات بعد تحديث الصفحة؟'],
    ja: [
        'SQLiteをインストールするには？',
        'SQLiteが対応しているプラットフォームは？',
        'React Nativeに対応しているライブラリはどれですか？',
        'ページを再読み込みしてもファイルを残すには？',
    ],
    ko: [
        'SQLite를 어떻게 설치하나요?',
        'SQLite는 어떤 플랫폼을 지원하나요?',
        'React Native를 지원하는 라이브러리는 무엇인가요?',
        '페이지를 새로고침해도 파일을 유지하려면 어떻게 하나요?',
    ],
    'zh-CN': ['如何安装 SQLite？', 'SQLite 支持哪些平台？', '哪些库支持 React Native？', '刷新页面后如何保留文件？'],
    'zh-TW': ['如何安裝 SQLite？', 'SQLite 支援哪些平台？', '哪些函式庫支援 React Native？', '重新整理頁面後如何保留檔案？'],
};

export function queries(lang) {
    const [install, platforms, mobile, persistence] = questions[lang];
    const prefix = lang === 'en' ? '' : '/' + lang;
    return [
        ['install', install, '/extensions/sqlite3/'],
        ['platforms', platforms, '/extensions/sqlite3/'],
        ['mobile', mobile, '/extensions/'],
        ['persistence', persistence, '/guide/files/'],
        ['opfs', 'OPFS', '/guide/files/'],
        ['sqlite', 'SQLite React Native', '/extensions/sqlite3/'],
        ['wasi', 'WASI libraries', '/extensions/'],
        ['linker', 'undefined symbol: sqlite3_open', '/guide/troubleshooting/'],
    ].map(([intent, query, path], i) => ({
        lang,
        intent,
        query,
        expected: prefix + path,
        group: i < 4 ? 'questions' : 'controls',
    }));
}
