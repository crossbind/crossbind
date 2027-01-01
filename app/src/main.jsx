import '/crossbind.js';
import { render } from 'preact';
import { useEffect, useRef, useState } from 'react';
import { events, language as appLanguage } from '@crossbind/extension-app/page';
import { directionOf } from '@crossbind/learn/src/i18n/languages.js';
import { preview } from '@crossbind/extension-preview/page';
import { takeArrows } from '@crossbind/extension-android-tv/page';
import Learn from './Learn.jsx';
import { setLanguage, t } from './i18n/index.js';
import { nativeWords } from './nativeWords.js';
import { APP_NAME } from './name.js';
import OutsideLink from './OutsideLink.jsx';
import Playground from './Playground.jsx';
import Projects from './Projects.jsx';
import Settings from './Settings.jsx';
import SignIn from './SignIn.jsx';
import TvApproval from './TvApproval.jsx';
import { SITE_DEMO, areasOf, browserLanguage, followTheme } from './parts.js';
import {
    IN_APP, IS_PHONE, IS_TV, mountTabs, selectTab,
} from './phone.js';
import { takeUpdate } from './updates.js';
import { useWide } from './wide.js';
import './styles.css';

const AREAS = areasOf(IN_APP && __APP_PROJECTS__);
const accounts = IN_APP && !SITE_DEMO;

// The app's own page: its areas as the system's tabs on a phone (phone.js) and a sidebar on a wide page, Learn first. Each
// area keeps its state while another shows, and the area shown, chosen again, goes back to its root. The page knows the
// accounts signed in and the one in use, as the extension gives them as the page starts, which a sign-in, a choice, a
// sign-out, the deletion, a list read signed out and a compile the cloud answered signed out change. A link reaches it
// through the extension alone: the page reads nothing of its own address. It starts in the language the host answered,
// null where the host gave none, and reads it again as the app comes to the front, as the system's settings change it.
function App({ started }) {
    const [language, setShownLanguage] = useState(started);
    const showLanguage = async (now) => {
        await showIn(now.current);
        setShownLanguage(now);
    };
    useEffect(() => {
        if (IN_APP) return events.on('active', () => appLanguage.read().then(showLanguage).catch(globalThis.reportError));
        if (language?.chosen) return undefined;
        const follow = () => showLanguage(browserLanguage(navigator.languages)).catch(globalThis.reportError);
        window.addEventListener('languagechange', follow);
        return () => window.removeEventListener('languagechange', follow);
    }, [language?.chosen]);
    const [area, setArea] = useState(AREAS[0]);
    const [again, setAgain] = useState(0);
    const [tabs, setTabs] = useState(IS_PHONE ? 'coming' : 'page');
    const isWide = useWide();
    const [state, setState] = useState(null);
    const [said, setSaid] = useState(null);
    const [note, setNote] = useState(null);
    const [linked, setLinked] = useState(null);
    const [cleared, setCleared] = useState([]);
    const [left, setLeft] = useState(null);
    const [signIn, setSignIn] = useState(0);
    const [tvCode, setTvCode] = useState(null);

    // What the extension held for the page: a link, which opens its session, asks about its TV's code, or says why it
    // opens none; a preview that ended, Projects' with its words where it has them; and a clearing that ended, Settings'
    // with what stays. A build without Projects hears and asks for none of them.
    const heard = {
        link: (link) => {
            if (link.tv) {
                setTvCode(link.tv);
                return;
            }
            setArea('Projects');
            if (link.session) setLinked({ session: link.session });
            else setNote({ words: t(link.message) });
        },
        ended: (ended) => {
            setArea('Projects');
            setNote(ended.message ? { words: t(ended.message) } : null);
        },
        cleared: (result) => {
            setArea('Settings');
            setCleared((now) => [...now, result]);
        },
    };
    const choose = useRef(null);
    choose.current = (name) => (name === area ? setAgain((count) => count + 1) : setArea(name));
    // While its page is narrow. It shows tabs of its own where the system's do not come.
    useEffect(() => {
        if (!IS_PHONE || isWide) return undefined;
        let isOver = false;
        const ready = SITE_DEMO ? Promise.resolve() : globalThis.Crossbind.initNative();
        const mounted = ready.then(() => mountTabs(AREAS, area, (name) => choose.current(name)));
        mounted.then(() => !isOver && setTabs('up'), (error) => {
            setTabs('page');
            globalThis.reportError(error);
        });
        return () => {
            isOver = true;
            setTabs('coming');
            mounted.then((unmount) => unmount(), () => {});
        };
    }, [isWide, language?.current]);
    useEffect(() => {
        if (tabs === 'up') selectTab(area);
    }, [area, tabs]);
    // Listening first, then asking for what was held, which misses none.
    useEffect(() => {
        if (!accounts) return undefined;
        let stops = [];
        (async () => {
            await globalThis.Crossbind.initNative();
            if (!__APP_PROJECTS__) {
                setState(await preview.account());
                return;
            }
            stops = [events.on('preview.link', heard.link), events.on('preview.ended', heard.ended), events.on('preview.cleared', heard.cleared)];
            const [account, links, ended, clearedHeld] = await Promise.all([preview.account(), preview.links(), preview.ended(), preview.cleared()]);
            setState(account);
            links.forEach(heard.link);
            ended.forEach(heard.ended);
            clearedHeld.forEach(heard.cleared);
        })().catch((error) => {
            setSaid(error.message);
            setState({ account: null, accounts: [], cloud: null, keyring: true });
        });
        return () => stops.forEach((stop) => stop());
    }, []);

    // The accounts as the extension has them now: one signed in, chosen or signed out, each with nothing left of the
    // last one's day. One that crossbind cloud signed out is named where another takes its place.
    const setAccounts = (now, words) => {
        const gone = state?.account;
        setSaid(words === undefined && gone && now.account && now.account.id !== gone.id ? t('{name} was signed out.', { name: gone.name }) : words ?? null);
        setLeft(null);
        setState(now);
    };
    const readAccounts = async (words) => setAccounts(await preview.account(), words);
    // After a call the cloud answered signed out: the accounts as they are left.
    const readGone = async () => {
        const now = await preview.account();
        if (now.accounts.length !== state.accounts.length) setAccounts(now);
    };
    const useAccount = async (id) => setAccounts(await preview.useAccount(id), null);
    // A compile with the account's token, which the extension makes: what is left of the day from its answer, and the
    // device signed out where the cloud answered so.
    const compile = async (request) => {
        try {
            const answer = await preview.compile(request);
            if (typeof answer.remaining === 'number') setLeft(answer.remaining);
            return answer;
        } catch (error) {
            const now = await preview.account().catch(() => null);
            if (now && now.account?.id !== state.account.id) setAccounts(now);
            throw error;
        }
    };
    const account = state?.account;
    // A sign-in takes its button away, and a remote's user is somewhere at all times.
    useEffect(() => {
        if (IS_TV && signIn > 0 && account && document.activeElement === document.body) document.querySelector('.areas [aria-current]')?.focus();
    }, [account?.id]);
    const startSignIn = () => setSignIn((count) => count + 1);
    const benches = {
        account, compile, left, onSignIn: startSignIn,
    };
    const views = {
        Learn: <Learn {...benches} isShown={area === 'Learn'} again={again} />,
        Playground: <Playground {...benches} isShown={area === 'Playground'} again={again} />,
        Projects: (
            <Projects
                key={account?.id}
                isShown={area === 'Projects'}
                account={state ? account : undefined}
                note={note}
                linked={linked}
                onSignIn={startSignIn}
                onSignedOut={() => readAccounts()}
                onLinkTaken={(taken) => setLinked((now) => (now === taken ? null : now))}
            />
        ),
        Settings: (
            <Settings
                isShown={area === 'Settings'}
                again={again}
                state={state}
                said={said}
                cleared={cleared}
                language={language}
                onLanguage={async (code) => showLanguage(IN_APP ? await appLanguage.choose(code) : browserLanguage(navigator.languages, code))}
                onSignIn={startSignIn}
                onSignedOut={readAccounts}
                onUse={useAccount}
            />
        ),
    };
    return (
        <>
            {AREAS.map((name) => <main key={name} class="view" aria-label={t(name)} hidden={name !== area}>{views[name]}</main>)}
            {(isWide || tabs === 'page') && (
                <nav class="areas" aria-label={t('Areas')}>
                    <div class="brand">{APP_NAME}</div>
                    {AREAS.map((name) => (
                        <button key={name} type="button" aria-current={name === area ? 'page' : undefined} onClick={() => choose.current(name)}>{t(name)}</button>
                    ))}
                </nav>
            )}
            {accounts && __APP_PROJECTS__ && <TvApproval code={tvCode} state={state} onSignIn={startSignIn} onRefused={readGone} onClose={() => setTvCode(null)} />}
            {accounts && <SignIn attempt={signIn} onSignedIn={() => readAccounts(null)} />}
            {IS_TV && <OutsideLink />}
        </>
    );
}

// The page and the words the preview extension draws itself, in this language.
async function showIn(code) {
    await setLanguage(code);
    document.documentElement.lang = code;
    document.documentElement.dir = directionOf(code) ?? 'ltr';
    if (accounts) await preview.setWords(nativeWords());
}

async function start() {
    let language = null;
    try {
        // A direct /crossbind.js import has no header binding to supply Vite's asset name.
        if (!SITE_DEMO) await globalThis.Crossbind.initNative(IN_APP ? undefined : { paths: { wasm: '/crossbind.wasm' } });
        language = IN_APP ? await appLanguage.read() : browserLanguage(navigator.languages);
        await showIn(language.current);
    } catch (error) {
        globalThis.reportError(error);
    }
    render(<App started={language} />, document.getElementById('root'));
    if (IN_APP && !SITE_DEMO && language) takeUpdate().catch(globalThis.reportError);
    if (IN_APP && __APP_HYBRID_E2E__) await import('../e2e/hybrid-probe.mjs');
}

followTheme(document.documentElement, matchMedia('(prefers-color-scheme: dark)'));
if (IN_APP) takeArrows();
start();
if (IN_APP && __APP_E2E__ && !__APP_HYBRID_E2E__) import('../e2e/flow.js');
