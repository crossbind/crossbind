// The page-location extension's page, its README (extensions/page-location/README.md), in Arabic, keyed by its English.
export default {
    'page-location': 'page-location',
    'navigator.geolocation on macOS, which WKWebView leaves out.':
        'navigator.geolocation على macOS، الذي يتركه WKWebView.',
    npm: 'npm',
    Source: 'المصدر',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'يأتي مع `@crossbind/extension-app`: فلا حاجة إلى تثبيته ولا إلى إدراجه.',
    'What it does': 'ما يفعله',
    'A macOS page gets `navigator.geolocation`, which WKWebView does not give it, when `app({ permissions })` lists the location. The system asks its user first.':
        'تحصل صفحة macOS على `navigator.geolocation`، الذي لا يمنحها إياه WKWebView، حين يدرج `app({ permissions })` الموقع. ويسأل النظام المستخدم أولًا.',
    Options: 'الخيارات',
    "`app({ permissions: { location } })` turns it on, with the reason the system shows, as `{ location: 'To show where you are' }`.":
        "يفعّله `app({ permissions: { location } })`، مع السبب الذي يعرضه النظام، مثل `{ location: 'To show where you are' }`.",
    Platforms: 'المنصات',
    'macOS alone.': 'macOS وحده.',
    'Replace or leave out': 'الاستبدال أو الاستبعاد',
    "It holds the role `page-location`. An extension with `replaces: 'page-location'` takes it; `without: ['page-location']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ permissions: { location } })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "يشغل الدور `page-location`. ويأخذه ملحق فيه `replaces: 'page-location'`؛ ويستبعده `without: ['page-location']` في `crossbind.config.js`. واستبعاده مع تعيين `app({ permissions: { location } })` يوقف البناء. ويوضح [الدليل](/guide/extensions/#replace) الطريقة، و [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) ما يجيب عنه البديل.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        'يضم [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) الخطافات (hooks) التي يجيب عنها البديل.',
};
