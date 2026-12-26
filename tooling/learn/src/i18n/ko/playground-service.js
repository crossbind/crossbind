// What the playground service answers with (tooling/cloud-contracts/playground.js) and what its compiler says of a project it
// will not take (tooling/playground/compiler/validate.js), in Korean, keyed by the English they send. A message that names
// a number stays English.
export default {
    'Send JSON.': 'JSON을 보내세요.',
    'The body is not JSON.': '요청 본문이 JSON이 아닙니다.',
    'The compiler is restarting; try again in a moment.': '컴파일러가 다시 시작하는 중입니다. 잠시 후 다시 시도하세요.',
    'The compiler is busy; try again in a moment.': '컴파일러가 사용 중입니다. 잠시 후 다시 시도하세요.',
    'The compiler failed; try again later.': '컴파일러에 오류가 발생했습니다. 나중에 다시 시도하세요.',
    'The playground has run out of compiles for today; it opens again tomorrow.':
        '오늘 플레이그라운드의 컴파일 횟수를 모두 사용했습니다. 내일 다시 열립니다.',
    'The playground is paused; the examples on this page still run.': '플레이그라운드가 일시 중지되었습니다. 이 페이지의 예시는 계속 실행됩니다.',
    'Compiles are accepted from the playground page only.': '컴파일은 플레이그라운드 페이지에서만 요청할 수 있습니다.',
    'This account was deleted; sign in again to make a new one.': '이 계정은 삭제되었습니다. 새 계정을 만들려면 다시 로그인하세요.',
    'This account or network may not compile here.': '이 계정 또는 네트워크에서는 여기서 컴파일할 수 없습니다.',
    'This account was signed out everywhere; sign in again.': '이 계정은 모든 곳에서 로그아웃되었습니다. 다시 로그인하세요.',
    'The browser check did not pass; reload the page and try again.': '브라우저 확인을 통과하지 못했습니다. 페이지를 새로 고친 후 다시 시도하세요.',
    'Sign out from the playground page.': '플레이그라운드 페이지에서 로그아웃하세요.',
    'crossbind cloud answers over https alone.': 'crossbind cloud는 https로만 응답합니다.',
    'Too many requests from this network; try again in a minute.': '이 네트워크에서 요청이 너무 많습니다. 1분 후 다시 시도하세요.',
    'Not found.': '찾을 수 없습니다.',
    'Send {"files": {"main.js": "...", "native/<name>.h": "..."}, "packages": ["..."]}.':
        '{"files": {"main.js": "...", "native/<name>.h": "..."}, "packages": ["..."]} 형식으로 보내세요.',
    'Each file must be text.': '모든 파일은 텍스트여야 합니다.',
    'Send "packages" as a list of package ids.': '"packages"는 패키지 ID 목록으로 보내세요.',
    'Send {"files": {...}, "packages": [...]} and nothing else.':
        '{"files": {...}, "packages": [...]}만 보내고 다른 것은 보내지 마세요.',
    'Nothing to bind: add a header or a Rust file under native/, or a package main.js imports.':
        '바인딩할 것이 없습니다. native/ 아래에 헤더 파일이나 Rust 파일을 추가하거나, main.js가 가져오는 패키지를 추가하세요.',
};
