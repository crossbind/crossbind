// The tutorial's "The cost of a call" lesson (tooling/learn/src/tutorial.js) in Korean, keyed by its English.
export default {
    Runtime: '런타임',
    'The cost of a call': '호출 비용',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} crossbind 자습서 {number}단계입니다.',
    'What a call into native code costs, measured, and why one call beats many.':
        '네이티브 코드 호출에 드는 비용을 측정하고, 한 번의 호출이 여러 번의 호출보다 나은 이유를 알아봅니다.',
    'A call into native code costs more than a call inside it. Cross once with the whole job, not once for every item.':
        '네이티브 코드로 들어가는 호출은 네이티브 코드 안의 호출보다 비용이 큽니다. 항목마다 한 번씩이 아니라, 작업 전체를 가지고 한 번만 넘어가세요.',
    'Both halves of `main.js` add the numbers from 1 to 50,000. The first calls `add` for each number; the second hands the loop to C++ with one call to `sumTo`. The work is the same, and the gap between the two timings is the cost of 50,000 crossings.':
        '`main.js`의 두 부분은 모두 1부터 50,000까지의 숫자를 더합니다. 첫 번째는 숫자마다 `add`를 호출하고, 두 번째는 `sumTo` 호출 한 번으로 반복을 C++에 넘깁니다. 하는 일은 같으며, 두 시간의 차이가 50,000번 넘나드는 비용입니다.',
    'In a Web Worker each crossing is also a message to another thread, so the gap grows many times over. And native code is not faster by nature: for a small job the crossing can cost more than it saves, so measure, as this sample does.':
        'Web Worker에서는 넘나들 때마다 다른 스레드로 메시지도 보내므로 차이가 몇 배로 커집니다. 그리고 네이티브 코드가 원래 더 빠른 것은 아닙니다. 작은 작업에서는 넘나드는 비용이 절약하는 시간보다 클 수 있으니, 이 샘플처럼 측정하세요.',
    'Try it': '해 보기',
    'Halve and double `count`, and watch how each timing follows.':
        '`count`를 절반으로 줄이고 두 배로 늘려 보며, 각 시간이 어떻게 따라 변하는지 보세요.',
    'Your project': '내 프로젝트',
    '`{create}` starts a project of your own. From there:': '`{create}` 명령으로 내 프로젝트를 시작하세요. 그다음에는 다음을 참고하세요.',
    '[Quick start](/guide/quick-start/): crossbind in a new or an existing project.':
        '[빠른 시작](/guide/quick-start/): 새 프로젝트나 기존 프로젝트에 crossbind 추가하기.',
    '[C++ bindings](/guide/cpp/): every type, pointers and buffers, constants and memory.':
        '[C++ 바인딩](/guide/cpp/): 모든 타입, 포인터와 버퍼, 상수와 메모리.',
    '[Rust](/guide/rust/) and [crates.io](/guide/crates-io/): Rust files and crates.':
        '[Rust](/guide/rust/)와 [crates.io](/guide/crates-io/): Rust 파일과 크레이트.',
    '[Libraries](/extensions/#libraries): ready-made C and C++ libraries, from SQLite to GDAL.':
        '[라이브러리](/extensions/#libraries): SQLite부터 GDAL까지, 바로 쓸 수 있는 C와 C++ 라이브러리.',
    '[Apps](/guide/apps/): the same page and native code as a desktop and phone app.':
        '[앱](/guide/apps/): 같은 페이지와 네이티브 코드로 만드는 데스크톱 앱과 모바일 앱.',
    '[Runtime API](/reference/js/init-native/), [Configuration](/reference/config/crossbind-config/) and [CLI](/reference/cli/): `initNative()`, `crossbind.config.js` and the command line.':
        '[Runtime API](/reference/js/init-native/), [설정](/reference/config/crossbind-config/), [CLI](/reference/cli/): `initNative()`, `crossbind.config.js`, 명령줄.',
    '[Playground](/playground/): every sample, free to change, with more packages.':
        '[플레이그라운드](/playground/): 마음껏 바꿀 수 있는 모든 샘플과 더 많은 패키지.',
    'Tutorial: {title}': '자습서: {title}',
};
