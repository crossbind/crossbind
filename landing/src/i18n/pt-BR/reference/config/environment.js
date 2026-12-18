// The reference's "Environment variables" page (src/reference/pages/config/environment.js) in Brazilian Portuguese, keyed by its English.
export default {
    'Environment variables': 'Variáveis de ambiente',
    'The environment variables crossbind reads, at build time and in the app.':
        'As variáveis de ambiente que o crossbind lê, em tempo de compilação e no app.',
    'The environment variables crossbind and the apps it builds read.':
        'As variáveis de ambiente que o crossbind e os apps que ele compila leem.',
    'Opens this page instead of `crossbind://app/`, in a debug build only; the Vite plugin sets it to the dev server.':
        'Abre esta página em vez de `crossbind://app/`, só em uma compilação de depuração; o plugin do Vite a define como o servidor de desenvolvimento.',
    "In a debug build on an iPhone or iPad, the dev server's address and port, as `192.168.1.6:5173` or `[2001:db8::5]:5173`: the app listens on the device's `localhost` at the port of `CROSSBIND_APP_URL` and carries every connection there to it. `crossbind app dev -p ios -a device` sets it, and `CROSSBIND_APP_URL` to `http://localhost:<port>/`.":
        'Em uma compilação de depuração em um iPhone ou iPad, o endereço e a porta do servidor de desenvolvimento, como `192.168.1.6:5173` ou `[2001:db8::5]:5173`: o app escuta no `localhost` do dispositivo na porta de `CROSSBIND_APP_URL` e leva toda conexão dali até ele. `crossbind app dev -p ios -a device` a define, e define `CROSSBIND_APP_URL` como `http://localhost:<port>/`.',
    "Writes the page's console and uncaught errors to the app's output; on during development. A Windows app has no console of its own, so it writes only to an output that is redirected, as a development session's is. With it, an app that cannot start says why in its output alone, without a message box.":
        'Escreve o console da página e os erros não capturados na saída do app; ativado durante o desenvolvimento. Um app Windows não tem console próprio, então só escreve em uma saída redirecionada, como é a de uma sessão de desenvolvimento. Com ela, um app que não consegue iniciar diz por que só na saída dele, sem uma caixa de mensagem.',
    "An Android app takes them as its activity's string extras (`adb shell am start --es CROSSBIND_APP_CONSOLE 1 …`) and writes to logcat, under the tag `Crossbind`: the URL only on `localhost`, and the console only in a debuggable app.":
        'Um app Android as recebe como extras de string da activity dele (`adb shell am start --es CROSSBIND_APP_CONSOLE 1 …`) e escreve no logcat, com a tag `Crossbind`: a URL só em `localhost`, e o console só em um app depurável.',
};
