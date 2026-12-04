// The next extension's page, its README (extensions/next/README.md), in Vietnamese, keyed by its English.
export default {
    next: 'next',
    '`crossbind(nextConfig)` around a Next.js config, under Turbopack or webpack. Next.js 16 or later.':
        '`crossbind(nextConfig)` bao quanh cấu hình Next.js, dưới Turbopack hoặc webpack. Next.js 16 trở lên.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind có sẵn nó dưới dạng dependency: không cần cài đặt hay khai báo gì.',
    Use: 'Cách dùng',
    "The C++ runs in the browser, so a component that calls it is a client component (`'use client'`) and calls `initNative()` in an effect.":
        "C++ chạy trong trình duyệt, nên component gọi nó là client component (`'use client'`) và gọi `initNative()` trong một effect.",
    "The wrapper adds Turbopack's rules and webpack's for headers and `.rs` files, and finds the file of each `cargo:` import and dependency's header. `next build` puts `crossbind.js` and `crossbind.wasm` under `/_next/static/crossbind/`, and `next dev` serves them from crossbind as the page asks, linked again after a change. A multithreaded page gets the headers that isolate it on every route. Turbopack takes the named imports as the config loads, so under it `next dev` finds a new one after a restart.":
        'Wrapper thêm các rule của Turbopack và của webpack cho file header và file `.rs`, và tìm file của mỗi import `cargo:` và file header của dependency. `next build` đặt `crossbind.js` và `crossbind.wasm` dưới `/_next/static/crossbind/`, còn `next dev` phục vụ chúng từ crossbind khi trang yêu cầu, link lại sau mỗi thay đổi. Một trang đa luồng nhận các header cô lập nó trên mọi route. Turbopack nhận các import theo tên khi cấu hình được tải, nên dưới Turbopack, `next dev` chỉ thấy import mới sau khi khởi động lại.',
    Replace: 'Thay thế',
    'An extension named `next` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Một extension tên `next` mà `crossbind.config.js` khai báo, có integration riêng, sẽ thế chỗ nó.',
};
