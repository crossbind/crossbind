// What the playground service answers with (tooling/cloud-contracts/playground.js) and what its compiler says of a project it
// will not take (tooling/playground/compiler/validate.js), in Spanish, keyed by the English they send. A message that names
// a number stays English.
export default {
    'Send JSON.': 'Envía JSON.',
    'The body is not JSON.': 'El cuerpo no es JSON.',
    'The compiler is restarting; try again in a moment.':
        'El compilador se está reiniciando; inténtalo de nuevo en un momento.',
    'The compiler is busy; try again in a moment.': 'El compilador está ocupado; inténtalo de nuevo en un momento.',
    'The compiler failed; try again later.': 'El compilador falló; inténtalo de nuevo más tarde.',
    'The playground has run out of compiles for today; it opens again tomorrow.':
        'El playground se quedó sin compilaciones por hoy; vuelve a abrir mañana.',
    'The playground is paused; the examples on this page still run.':
        'El playground está en pausa; los ejemplos de esta página siguen funcionando.',
    'Compiles are accepted from the playground page only.':
        'Solo se aceptan compilaciones desde la página del playground.',
    'This account was deleted; sign in again to make a new one.':
        'Esta cuenta se eliminó; inicia sesión de nuevo para crear otra.',
    'This account or network may not compile here.': 'Esta cuenta o red no puede compilar aquí.',
    'This account was signed out everywhere; sign in again.':
        'Se cerró la sesión de esta cuenta en todas partes; inicia sesión de nuevo.',
    'The browser check did not pass; reload the page and try again.':
        'La comprobación del navegador no se superó; recarga la página e inténtalo de nuevo.',
    'Sign out from the playground page.': 'Cierra la sesión desde la página del playground.',
    'crossbind cloud answers over https alone.': 'crossbind cloud solo responde por https.',
    'Too many requests from this network; try again in a minute.':
        'Demasiadas solicitudes desde esta red; inténtalo de nuevo en un minuto.',
    'Not found.': 'No encontrado.',
    'Send {"files": {"main.js": "...", "native/<name>.h": "..."}, "packages": ["..."]}.':
        'Envía {"files": {"main.js": "...", "native/<name>.h": "..."}, "packages": ["..."]}.',
    'Each file must be text.': 'Cada archivo debe ser texto.',
    'Send "packages" as a list of package ids.': 'Envía "packages" como una lista de ids de paquete.',
    'Send {"files": {...}, "packages": [...]} and nothing else.': 'Envía solo {"files": {...}, "packages": [...]}.',
    'Nothing to bind: add a header or a Rust file under native/, or a package main.js imports.':
        'Nada que exponer a JavaScript: añade un archivo de encabezado o un archivo de Rust en native/, o un paquete que importe main.js.',
};
