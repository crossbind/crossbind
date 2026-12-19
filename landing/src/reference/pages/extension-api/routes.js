export default {
    slug: 'extension-api/routes',
    title: 'Routes and origins',
    description: 'The URLs an extension serves the page, and the origins the page runs on.',
    lede: 'The URLs an extension\'s route serves the page, and the origins the page and its frames run on.',
    blocks: [
        { type: 'h2', id: 'routes', text: 'Routes' },
        {
            type: 'p',
            text: 'An extension serves the page URLs of its own, `crossbind://app/ext/<extension>/<path>`, which Android\'s WebView takes as `https://appassets.androidplatform.net/ext/<extension>/<path>`. `routeUrl(extension, path)` from `@crossbind/extension-app/page` names them, for the page\'s `<img>`, `<video>` and `fetch()`. Its route gets each GET and HEAD, with the path decoded and the request\'s headers. The host answers:',
        },
        {
            type: 'ul',
            items: [
                'another method with 405, as Android\'s WebView gives no request\'s body, so what the page sends goes as a call\'s options;',
                'a path that could lead out of a folder it is joined to with 400;',
                'a URL of an extension without a route with 404.',
            ],
        },
        {
            type: 'p',
            text: 'Any of the app\'s pages may load the URLs, as they load the page\'s own files, without the token the page\'s calls carry, so a route serves only what the page may see. The page\'s own files keep out of a folder `ext` at their top, whose URLs the routes take.',
        },
        {
            type: 'code',
            file: 'C++',
            code: `registry.route([folder = registry.options()["folder"].asString()](crossbind::Request request) {
    if (request.path() == "/hello.txt") {
        request.respond(200, {{"Content-Type", "text/plain; charset=utf-8"}}, "hello");
        return;
    }
    // A file of the extension's folder, which the host reads on a thread of its own.
    request.respondFile(folder + request.path());
});`,
        },
        {
            type: 'entries',
            items: [
                { name: '`method()`', text: '`GET` or `HEAD`.' },
                {
                    name: '`path()`',
                    text: 'What follows the extension\'s name, decoded, from its `/`, as `/clips/intro.mp4`: never with a part `..`, nor an empty one, and on Windows never with a `\\` or a `:`, so it joins to a folder within it.',
                },
                { name: '`query()`', text: 'What follows the `?`, as the URL has it.' },
                { name: '`header(name)`', text: 'The request\'s header of that name, in any case, or `""`.' },
                { name: '`page()`', text: 'The page that asks.' },
                {
                    name: '`respond(status, headers, body)`',
                    text: 'Answers with the whole body, of the type its `Content-Type` header names, `application/octet-stream` without one, and of the body\'s own length, whatever `Content-Length` the headers give; a HEAD gets the headers alone, with the `Content-Length` they give where it is a number of bytes, as a proxy passes its source\'s, and the body\'s own length otherwise. A webview follows no redirect of an app\'s URLs, so `status` is no 3xx one.',
                },
                {
                    name: '`respondFile(path)`',
                    text: 'Answers with a file, which the host reads on a thread of its own, of the type its extension names, as for the page\'s files: the part a `Range` header asks for, as 206, up to 4 MiB of it, from where the webview asks for more, as a video\'s player does; 416 for a range past its end; the whole file otherwise; 404 for no regular file there.',
                },
            ],
        },
        {
            type: 'p',
            text: 'The route runs on the thread the webview asks on, the main thread but on Android, which it must not hold up: it answers there, or hands the request on, as `respondFile()` does to a thread of its own. A request that every copy lets go of unanswered gets 500.',
        },
        {
            type: 'ul',
            items: [
                'A route answers whole, as WebView2 reads a response only once all of it is there; what comes in parts, as progress or a log, goes as a call\'s messages.',
                'Android\'s WebView applies a request\'s Range to any answer, as a server would to its whole body: a route\'s 200 to such a request gives the page the part the range names, and its 206, as `respondFile()`\'s, and its failures reach the page as the route gave them. It measures an answer in an int, so it takes no file of 2 GiB or more.',
                'During development the page comes from the dev server, so the routes answer any origin, as the page\'s files do.',
            ],
        },

        { type: 'h2', id: 'origins', text: 'Origins' },
        {
            type: 'p',
            text: 'An extension serves an origin of the app\'s own beside the app\'s, as the page of a project the app shows, with `serveOrigin(name, role, handler)`: a page of it reaches the app\'s functions that name its role, and nothing else of the app\'s. It is `crossbind://<name>` on Apple\'s platforms and Linux, and `http://<name>.localhost` on Android and Windows, where the webviews keep a scheme of the app\'s from storage of its own: a page of it is a secure context, with storage of its origin\'s own, which stays from one run to the next as the same name is served again. A page of the role `app` loads it, in its window or in a frame, as `location.href = url` does with the `url()` a function gave it.',
        },
        {
            type: 'code',
            file: 'C++',
            code: `// The notes of acme's, as pages of their own role: notes.open serves them and gives the page their URL.
registry.function("acme.open", [](crossbind::Call call) {
    crossbind::Origin origin = crossbind::serveOrigin("acme-notes", "notes", [](crossbind::Request request) {
        request.respond(200, {{"Content-Type", "text/html; charset=utf-8"}}, "<h1>Notes</h1>");
    });
    call.resolve(origin.url());
    keep(std::move(origin));
});`,
        },
        {
            type: 'ul',
            items: [
                '`serveOrigin(name, role, handler)` and `serveOrigin(name, role, handler, label)`: From any thread, once the app\'s extensions have all started, as from `onStart` or a function. `name`, its host: lowercase letters and digits, which dashes may join, 63 at most, neither `app` nor a name served now; `role`, what its pages are, of the same letters, not `app`. What it refuses throws, saying why. `handler` gets each GET and HEAD of the origin as a route gets its own (a `Request`, as [Routes](/reference/extension-api/routes/#routes) tells), its path from the origin\'s `/`, on the thread the webview asks on, which it must not hold up. Unlike a route\'s, its `path()` holds the colons, backslashes and empty parts a dev server\'s URLs have, as Vite\'s `/@id/__x00__virtual:…` or `/@fs/C:/…`, never a part `..`, so a handler that joins it to a folder checks it itself. The host answers another method with 405, what `handler` throws with 500, and two kinds of path itself: those under `/__crossbind/b/`, the bytes its pages\' calls send and take, with their token, and `/__crossbind/app.js`, `@crossbind/extension-app/page` for its pages, below. A request\'s `page()` is the page its window shows as the request arrives, which a frame, a worker or a page on its way out asks for as well, so a handler decides nothing by it. `label`, as a project\'s name, is what its pages\' dialogs are titled with, the host\'s own `page-dialogs`\' and `dialog`\'s, where the app\'s own pages\' show the app\'s name: its pages\' `label()` gives it, and the app\'s name without one.',
                '`Origin`: Any thread may hold a copy. `url()`, its URL with the path `/`, as `crossbind://acme-notes/`. `end()`, from any thread, once: its pages\' calls fail from then on, saying it ended, and those that wait for their answers are cancelled, as are its pages\' dialogs; each window that shows one of its pages, a `blob:` document one of them made among them, or whose first page of it was on its way, shows the app\'s first page again; and its requests get 404 without its handler. The last copy that lets it go ends it as well.',
            ],
        },
        { type: 'p', text: 'What its pages reach:' },
        {
            type: 'ul',
            items: [
                'The top frame of each of its pages gets a token of the origin\'s own, in every window, which no frame of it and no page of another origin gets: its calls reach the functions that list its role, in `function(name, roles, fn)`, with a `Call::page()` of that `role()`, its bytes go to its own origin\'s `/__crossbind/b/`, and the host refuses its token anywhere else, as it refuses the app\'s own at a served origin.',
                'The app\'s module, `events.held()` and the functions of the role `app`, which `function(name, fn)` adds and `@crossbind/extension-app/page`\'s own functions are, refuse it, naming the function and both roles: "crossbind: a page of the role project does not reach app.paths, which pages of the role app call". Of `@crossbind/extension-app/page`\'s functions, the host\'s `dialog.message` and `shell.openExternal` take pages of the role `project` as well. Of the events, it hears the ones `emit(name, value, page)` sends it.',
                '`@crossbind/extension-app/page`, which it imports from `/__crossbind/app.js`: the host answers that path for every served origin from a file the app\'s build puts beside the host\'s own, in a built app and during development alike, so the page gets the names the app\'s own page imports, of the app\'s own version, whatever the origin\'s source holds. Its calls take the token and the base the host gives the top frame, with no `initNative()`, and leave `globalThis.Crossbind` to the page\'s own `crossbind.js`, as a web build\'s.',
                'Its dialogs, file inputs, downloads, drops and the devices it asks for reach their holders with its page, whose `role()` they read. The host\'s own `page-permissions` allows the devices of `app({ permissions })` to pages of the role `app` alone.',
                'It stays on its origin: the app\'s own origins and the other served ones are refused it, as [Navigation](/reference/extension-api/page/#navigation) tells.',
                'Its element full screen fills its window, not the screen, on Windows, where WebView2 leaves a page\'s full screen to the host: the window follows a page of the role `app` alone, so a served origin\'s page keeps the window\'s title and frame. macOS\'s and Linux\'s web views take the window full screen themselves, which an extension turns off where it must.',
            ],
        },
        {
            type: 'p',
            text: '`fetch(method, url, headers, done)` and `fetch(method, url, headers, body, done)` are the host\'s fetch, which a handler asks its pages\' source with, and an extension a server of its own, from any thread:',
        },
        {
            type: 'ul',
            items: [
                '`GET`, `HEAD`, `POST` or `DELETE` of an http or https URL with these headers, without cookies, a cache or credentials, and with `Accept-Encoding: identity`, so a body comes as the server sent it. TLS is checked as the system checks it, with no trust of the host\'s own.',
                '`body`, a `POST`\'s or a `DELETE`\'s, 1 MiB at most, goes as it is given, of the type the headers\' `Content-Type` names: a system\'s client may name one of its own for a body sent without it.',
                'A `GET` and a `HEAD` follow a redirect within the URL\'s origin, 20 at most, and give back one elsewhere as its 3xx, which no webview follows for an app\'s origin. A `POST` and a `DELETE` follow none and give back each as its 3xx, so their body goes to the URL alone, once.',
                '`done` gets once, on a thread of the fetch\'s, the main thread on Linux, why it failed, in the system\'s words or as one of the host\'s limits (a length declared over 256 MiB, at once; an answer past 256 MiB; over 60 s in all), or the answer: a `FetchResponse` of its `status`, its `headers`, their names in lower case, and its `body`.',
                'Another method, another scheme, a URL with a user\'s name or a password, with spaces or with bytes outside ASCII, a header that would end its line, a body of a `GET` or a `HEAD` or one over 1 MiB, and no `done`, throw.',
                'Plain http goes where the platform lets the app send it: on Apple\'s platforms App Transport Security decides, which lets it through to a local address in an app whose Info.plist gives `NSAppTransportSecurity: { NSAllowsLocalNetworking: true }` (an extension\'s `plist` on `macos` and `ios`); on Android to `localhost` and `127.0.0.1`, and to any address in an app an extension of whose asks for `cleartext`; on Linux and Windows to any address.',
            ],
        },
    ],
};
