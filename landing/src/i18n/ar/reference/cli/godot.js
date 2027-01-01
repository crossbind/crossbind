// The reference's "crossbind godot" page (src/reference/pages/cli/godot.js) in Arabic, keyed by its English.
export default {
    'crossbind godot': 'crossbind godot',
    godot: 'godot',
    'Run, test and share a Godot game.': 'تشغيل لعبة Godot واختبارها ومشاركتها.',
    'Run, test and share a Godot game. Install [the Godot extension](/extensions/godot/) and run the commands in the folder of `project.godot`. [crossbind build](/reference/cli/build/) exports the game.':
        'تشغيل لعبة Godot واختبارها ومشاركتها. يُثبَّت [ملحق Godot](/extensions/godot/) وتُشغَّل الأوامر في المجلد الذي يحوي `project.godot`. ويصدّر [crossbind build](/reference/cli/build/) اللعبة.',
    Commands: 'الأوامر',
    'Install the last Android build on the attached phone or headset, open it and show its log until the game ends. On a Quest the log includes the frame rate.':
        'يثبّت آخر بناء لنظام Android على الهاتف أو النظارة الموصولة، ويفتحه ويعرض سجلّه حتى تنتهي اللعبة. وعلى Quest يتضمن السجلّ معدّل الإطارات.',
    'Install a debug build on the attached phone or headset and show each edit as you save it. It needs Godot 4.4 or later. [The extension](/extensions/godot/) says which edits restart the scene or the game.':
        'يثبّت بناءً للتصحيح على الهاتف أو النظارة الموصولة ويعرض كل تعديل فور حفظه. ويتطلب Godot 4.4 أو أحدث. ويوضّح [الملحق](/extensions/godot/) أي التعديلات تعيد تشغيل المشهد أو اللعبة.',
    'Write the game to `dist/preview`, to [share it in crossbind Lab on a headset](/guide/virtual-reality/#share-godot). With `outDir` set, the folder is `preview` in it.':
        'يكتب اللعبة في `dist/preview` من أجل [مشاركتها في crossbind Lab على نظارة](/guide/virtual-reality/#share-godot). وعند ضبط `outDir` يكون المجلد `preview` بداخله.',
    "Put a `.gdignore` in `node_modules`, so that Godot's editor does not import the packages in it. A build does it too.":
        'يضع ملف `.gdignore` في `node_modules` كي لا يستورد محرر Godot الحزم الموجودة فيه. ويفعل البناء ذلك أيضًا.',
    'Open the project in Meta XR Simulator on a Mac with Apple silicon. It comes with `@crossbind/extension-openxr`. Arguments after `--` go to the game.':
        'يفتح المشروع في Meta XR Simulator على جهاز Mac بمعالج Apple silicon. ويأتي الأمر مع `@crossbind/extension-openxr`. وتذهب الوسائط التي تلي `--` إلى اللعبة.',
    Options: 'الخيارات',
    'Choose `android`, the only platform of `godot open` and `godot dev`.':
        'اختيار `android`، وهي المنصة الوحيدة للأمرين `godot open` و `godot dev`.',
    'Choose the architecture `godot dev` builds for. The default is `arm64`.':
        'اختيار المعمارية التي يبني لها `godot dev`. والقيمة الافتراضية هي `arm64`.',
    'Play back a recording of the simulator, such as `test/walk.vrs`. The command fails if the game logs an error.':
        'يعيد تشغيل تسجيل من المحاكي، مثل `test/walk.vrs`. ويفشل الأمر إذا سجّلت اللعبة خطأً.',
    'What a preview takes': 'ما تتطلبه المعاينة',
    'A project for Godot 4.8 with a main scene and an Android export preset.':
        'مشروع لإصدار Godot 4.8 فيه مشهد رئيسي وإعداد تصدير مسبق لنظام Android.',
    'A game without C++ or other GDExtensions. Godot OpenXR Vendors is the exception, as Lab carries it. Run a game with C++ with `godot dev`.':
        'لعبة بلا C++\u200e وبلا ملحقات GDExtension أخرى. ويُستثنى Godot OpenXR Vendors لأن Lab يتضمنه. ويمكن تشغيل لعبة تحوي C++\u200e باستخدام `godot dev`.',
    "The controllers' actions in `openxr_action_map.tres`, in the project's folder. Lab does not read an action map from another file.":
        'إجراءات وحدات التحكم في `openxr_action_map.tres` داخل مجلد المشروع. ولا يقرأ Lab خريطة إجراءات من ملف آخر.',
};
