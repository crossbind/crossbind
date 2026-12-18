// The guide's "Customizing a build" page (src/guide/pages/customizing-a-build.js) in Korean, keyed by its English.
export default {
    'Customizing a build': '빌드 사용자 지정',
    'Start with one command, then move repeatable choices into the project.': '명령 하나로 시작한 다음, 반복되는 선택을 프로젝트로 옮기세요.',
    'Start with one command, then move repeatable choices into the project. Look at the [configuration reference](/reference/config/crossbind-config/) for the complete set of settings.':
        '명령 하나로 시작한 다음, 반복되는 선택을 프로젝트로 옮기세요. 전체 설정은 [설정 레퍼런스](/reference/config/crossbind-config/)를 참고하세요.',
    'Select one build': '빌드 하나 선택하기',
    'For a setting that varies with the target, write a function. Return the whole list for that target. A compiler can reuse an object across outputs, so select by platform or build type in `compileFlags`.':
        '타깃에 따라 달라지는 설정에는 함수를 작성하세요. 그 타깃의 목록 전체를 반환하세요. 컴파일러는 오브젝트를 여러 출력에서 재사용할 수 있으므로, `compileFlags`에서는 플랫폼이나 빌드 유형으로 선택하세요.',
    'Choose dependencies': '의존성 선택하기',
    'Install a library with `crossbind add`. To choose a dependency per platform, make `extensions` a function of `{ platform }`. Use `without` to leave out a named extension brought in by another package.':
        '`crossbind add`로 라이브러리를 설치하세요. 플랫폼별로 의존성을 고르려면 `extensions`를 `{ platform }`의 함수로 만드세요. 다른 패키지가 가져온, 이름을 지정한 확장을 빼려면 `without`을 쓰세요.',
    'Change a recipe': '레시피 변경하기',
    'Set [overrides](/reference/config/overrides/) to patch one library in this project. Rebuild after changing the recipe. Use `crossbind clean-deps` to discard locally rebuilt dependencies when you return to the published archives.':
        '이 프로젝트에서 라이브러리 하나를 패치하려면 [재정의](/reference/config/overrides/)를 설정하세요. 레시피를 바꾼 뒤에는 다시 빌드하세요. 게시된 아카이브로 돌아갈 때는 `crossbind clean-deps`로 로컬에서 다시 빌드한 의존성을 버리세요.',
    'Keep the settings separate': '설정을 분리해 두기',
    'Use `outDir` for files and `output` for the kind of build. Put C++ options on [cpp()](/reference/extension-options/cpp/), bundler arguments after `--` and runtime options in [initNative](/reference/js/init-native/).':
        '파일에는 `outDir` 설정을, 빌드 종류에는 `output` 설정을 쓰세요. C++ 옵션은 [cpp()](/reference/extension-options/cpp/)에, 번들러 인수는 `--` 뒤에, 런타임 옵션은 [initNative](/reference/js/init-native/)에 두세요.',
};
