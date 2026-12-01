# @crossbind/extension-back

Android's Back, which a page takes while it shows what Back closes.

It comes with `@crossbind/core-app-host`: there is nothing to install or list.

## Use

```js
import { back } from 'crossbind/app';

const release = await back.take(() => closeSheet());
// Once the sheet closed, however it closed:
release();
```

`back.take(listener)` resolves once the app holds Back for the page, with the function that lets go of it. While it is
taken, each Back calls `listener` and does nothing else: the page's history stays where it is, and the app stays in
front. Of several takers the newest alone hears a Back, and once it lets go, the one before it hears the next. While the
keyboard shows, Back is the keyboard's, as it is with none taken: it takes the keyboard down, and no listener hears it;
the next Back is the newest taker's. With none, Back is the app's own: back in the page's history first, and out of the
app with none, by the system's own back, whose animation of leaving shows.

The function that lets go returns nothing and may be called again. A page that goes, by a reload or another page,
lets go of all it took. A `listener` that throws leaves Back taken, and its error is the page's, as any uncaught one.

## Platforms

Android, for pages of the role `app`: a page of another role, as a project's in the crossbind app, is refused in the
host's words for a role. macOS, iOS, Linux and Windows have no Back: there `back.take` resolves with a function that does
nothing, asks the app for nothing, and never calls `listener`.

## Replace or leave out

It holds the role `back`. An extension with `replaces: 'back'` takes it; `app: { without: ['back'] }` in `crossbind.config.js` leaves it out. [The guide](https://crossbind.dev/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.

[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has the app's other functions.
