// What crossbind gives Rust's code (utils/languageApi.js), connected through the role as a project's state loads.
let api = null;

export function connect(given) {
    api = given;
}

export default function services() {
    if (!api) throw new Error("crossbind: Rust's code ran before crossbind connected it; a project's state connects it as it loads.");
    return api;
}
