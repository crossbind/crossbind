import { useI18n } from '../i18n/context.jsx';
import { LANGUAGES, pathIn } from '../i18n/index.js';
import { menuItemStyle, NavMenu } from './menu.jsx';

function GlobeIcon({ label }) {
    return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" role="img" aria-label={label}>
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        </svg>
    );
}

// A prerendered link cannot know the address's #section, so the click adds it and the reader stays where they were.
function keepSection(event) {
    if (!location.hash) return;
    event.preventDefault();
    location.assign(`${event.currentTarget.getAttribute('href')}${location.hash}`);
}

// Each language names itself and links this page in it: every page of the site is in every language, so the menu
// needs no other language's catalog to know it.
export default function LanguageMenu({ tokens, path }) {
    const { lang, t } = useI18n();

    return (
        <NavMenu
            tokens={tokens}
            label={(
                <>
                    <GlobeIcon label={t('Language')} />
                    {lang.toUpperCase()}
                </>
            )}
            className="language-menu"
            panelStyle={{ insetInlineStart: 'auto', insetInlineEnd: 0 }}
        >
            <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
                {LANGUAGES.map(({ code, name }) => (
                    <li key={code}>
                        <a
                            href={pathIn(code, path)}
                            hreflang={code}
                            lang={code}
                            onClick={keepSection}
                            aria-current={code === lang ? 'page' : undefined}
                            className="tap-target menu-item"
                            style={menuItemStyle(tokens, code === lang)}
                        >
                            {name}
                        </a>
                    </li>
                ))}
            </ul>
        </NavMenu>
    );
}
