// The reference's "crossbind doctor" page (src/reference/pages/cli/doctor.js) in Arabic, keyed by its English.
export default {
    'crossbind doctor': 'crossbind doctor',
    doctor: 'doctor',
    'Checks this machine and the project for what a build needs.':
        'يتحقق من أن هذا الجهاز والمشروع فيهما ما يحتاجه البناء.',
    "`crossbind doctor` checks this machine and the project for what crossbind's builds need.":
        'يتحقق `crossbind doctor` من أن هذا الجهاز والمشروع فيهما ما تحتاجه أبنية crossbind.',
    "Checks this machine and the project in the current folder for what crossbind's builds need: Node; Docker, or the runners of `RUNNER=REMOTE`; on a Mac, Xcode, CMake and `@crossbind/bridge-tools`; whether the project's config and extensions load; and for an app, its tool, `adb` and what each installer needs. An extension can add checks of its own, as `@crossbind/extension-conan` checks the `conan` on the `PATH`.":
        'يتحقق من أن هذا الجهاز والمشروع في المجلد الحالي فيهما ما تحتاجه عمليات البناء في crossbind: Node، و Docker أو مشغّلات `RUNNER=REMOTE`، وعلى Mac كلٌّ من Xcode و CMake و `@crossbind/bridge-tools`، وهل تُحمَّل إعدادات المشروع وملحقاته، وفي التطبيق أداته و `adb` وما يحتاجه كل مثبِّت. ويمكن للملحق أن يضيف فحوصًا خاصة به؛ فمثلًا يتحقق `@crossbind/extension-conan` من الأمر `conan` في `PATH`.',
    'Each check prints a line: `✓` when it passes, `!` for a warning, which stops some builds, or `✗` for a problem, which stops a build, with what to do about it. It exits 1 on a problem. It asks nothing and changes nothing, so CI can run it too; outside a project it checks the machine alone. For the stores and the keys that sign the app, run `crossbind app store` and `crossbind app key`.':
        'يطبع كل فحص سطرًا: `✓` عند النجاح، و `!` للتحذير الذي يوقف بعض عمليات البناء، و `✗` للمشكلة التي توقف البناء، مع ما ينبغي فعله. وينتهي برمز 1 عند وجود مشكلة. ولا يسأل عن شيء ولا يغيّر شيئًا، لذا يمكن تشغيله في CI أيضًا؛ وخارج المشروع لا يتحقق إلا من الجهاز. ولمعرفة ما تحتاجه المتاجر والمفاتيح التي توقّع التطبيق، يُشغَّل `crossbind app store` و `crossbind app key`.',
};
