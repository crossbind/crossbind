import { mobile } from './extensions/index.js';

// What crossbind's own packages say of themselves (each package.json's description, as the guide shows it) in Indonesian,
// keyed by the English. Pages fill them into their own sentences, so a package published in a later release reads in
// Indonesian from the start; test/i18n.test.mjs holds them to the packages.
export default {
    ...mobile.packages,
    "Native controls, forms and lists for app pages, with React, Vue and Svelte adapters.": "Kontrol, formulir, dan daftar native untuk halaman aplikasi dengan adaptor React, Vue, dan Svelte.",
    'Handoff on iOS and macOS, for the user activities the page sets and continues.':
        'Handoff di iOS dan macOS, untuk aktivitas pengguna yang diatur dan dilanjutkan halaman.',
    'Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review.':
        'Mengunggah aplikasi iOS atau macOS ke App Store Connect, untuk TestFlight dan App Review.',
    "The system clipboard's text, read and written whenever the system lets an app.":
        'Teks clipboard sistem, dibaca dan ditulis kapan pun sistem mengizinkan aplikasi.',
    'Sends an Android app to the Meta Horizon Store, to testers first and then to everyone.':
        'Mengirim aplikasi Android ke Meta Horizon Store, kepada penguji terlebih dahulu lalu kepada semua orang.',
    "Sends a Linux app's snaps to the Snap Store, to testers first and then to everyone.":
        'Mengirim snap aplikasi Linux ke Snap Store, kepada penguji terlebih dahulu lalu kepada semua orang.',
    "An Android app in a window on Meta Quest headsets.":
        "Aplikasi Android di dalam jendela pada headset Meta Quest.",
    "A Linux app's snap, strictly confined, for the Snap Store.":
        'Snap aplikasi Linux, dengan isolasi ketat, untuk Snap Store.',
    "Puts a desktop app's installers and update on a GitHub release.":
        'Menempatkan penginstal dan pembaruan aplikasi desktop di GitHub Release.',
    'Sends an Android bundle to a Google Play track, as a draft or a staged rollout.':
        'Mengirim bundel Android ke jalur Google Play, sebagai draf atau peluncuran bertahap.',
    "Sends a Windows app's MSIX packages and listing to the Microsoft Store through Partner Center's submission API.":
        'Mengirim paket MSIX dan listingan aplikasi Windows ke Microsoft Store melalui API pengiriman Partner Center.',
    "The quick actions of a phone app's icon.": 'Tindakan cepat pada ikon aplikasi ponsel.',
    "An app's own updates, whole or of its page alone, each checked against its Ed25519 signature.":
        'Pembaruan mandiri aplikasi, secara utuh atau halamannya saja, masing-masing diperiksa dengan tanda tangan Ed25519.',
};
