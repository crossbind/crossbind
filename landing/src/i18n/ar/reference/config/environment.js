// The reference's "Environment variables" page (src/reference/pages/config/environment.js) in Arabic, keyed by its English.
export default {
    'Environment variables': 'متغيرات البيئة',
    'The environment variables crossbind reads, at build time and in the app.':
        'متغيرات البيئة التي يقرؤها crossbind، وقت البناء وفي التطبيق.',
    'The environment variables crossbind and the apps it builds read.':
        'متغيرات البيئة التي يقرؤها crossbind والتطبيقات التي يبنيها.',
    'Opens this page instead of `crossbind://app/`, in a debug build only; the Vite plugin sets it to the dev server.':
        'يفتح هذه الصفحة بدلًا من `crossbind://app/`، في بناء debug فقط؛ ويضبطه المكوّن الإضافي في Vite على خادم التطوير.',
    "In a debug build on an iPhone or iPad, the dev server's address and port, as `192.168.1.6:5173` or `[2001:db8::5]:5173`: the app listens on the device's `localhost` at the port of `CROSSBIND_APP_URL` and carries every connection there to it. `crossbind app dev -p ios -a device` sets it, and `CROSSBIND_APP_URL` to `http://localhost:<port>/`.":
        'في بناء debug على iPhone أو iPad، عنوان خادم التطوير ومنفذه، مثل `192.168.1.6:5173` أو `[2001:db8::5]:5173`: إذ يستمع التطبيق على `localhost` في الجهاز عند منفذ `CROSSBIND_APP_URL` وينقل كل اتصال هناك إليه. ويضبطه `crossbind app dev -p ios -a device`، ويضبط `CROSSBIND_APP_URL` على `http://localhost:<port>/`.',
    "Writes the page's console and uncaught errors to the app's output; on during development. A Windows app has no console of its own, so it writes only to an output that is redirected, as a development session's is. With it, an app that cannot start says why in its output alone, without a message box.":
        'يكتب وحدة تحكم الصفحة والأخطاء غير الملتقطة في مخرجات التطبيق؛ وهو مفعّل أثناء التطوير. وليس لتطبيق Windows وحدة تحكم خاصة به، لذا لا يكتب إلا في مخرجات مُعاد توجيهها، كمخرجات جلسة التطوير. ومعه، يذكر التطبيق الذي لا يستطيع البدء السبب في مخرجاته وحدها، دون مربع رسالة.',
    "An Android app takes them as its activity's string extras (`adb shell am start --es CROSSBIND_APP_CONSOLE 1 …`) and writes to logcat, under the tag `Crossbind`: the URL only on `localhost`, and the console only in a debuggable app.":
        'يأخذها تطبيق Android كقيم إضافية نصية (string extras) لنشاطه (`adb shell am start --es CROSSBIND_APP_CONSOLE 1 …`)، ويكتب في logcat، تحت الوسم `Crossbind`: عنوان URL على `localhost` فقط، ووحدة التحكم في تطبيق قابل للتصحيح (debuggable) فقط.',
};
