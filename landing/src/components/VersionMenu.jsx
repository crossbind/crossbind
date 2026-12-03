import { CHANGELOG_PAGE } from '../changelog/page.js';
import { PACKAGES_URL, V1_DOCS_URL } from '../data.js';
import { guideHref } from '../guide/nav.js';
import { useI18n } from '../i18n/context.jsx';
import { msg } from '../i18n/index.js';
import { RELEASE } from '../release.js';
import { NavMenu } from './menu.jsx';

const ITEMS = [
    { label: msg('Changelog'), href: CHANGELOG_PAGE.href, path: CHANGELOG_PAGE.path },
    { label: msg('All packages'), href: PACKAGES_URL, path: PACKAGES_URL },
    { label: msg('Migration from v1'), href: guideHref('migration'), path: guideHref('migration') },
    { label: msg('cpp.js v1 docs'), href: V1_DOCS_URL, external: true },
];

const trimSlash = (value) => value.replace(/\/+$/, '');

// It ends the link row, so its panel hangs from the trigger's end.
export default function VersionMenu({ tokens, path }) {
    const { t, href } = useI18n();
    const here = trimSlash(path);
    const isReleasePage = here === trimSlash(CHANGELOG_PAGE.href) || `${here}/`.startsWith(PACKAGES_URL);
    const items = ITEMS.map((item) => ({ ...item, label: t(item.label), href: href(item.href), current: Boolean(item.path) && here === trimSlash(item.path) }));

    return (
        <NavMenu
            tokens={tokens}
            label={`v${RELEASE.version}`}
            active={isReleasePage}
            items={items}
            className="version-menu"
            style={{ marginInlineStart: 'auto', marginInlineEnd: 8 }}
            panelStyle={{ insetInlineStart: 'auto', insetInlineEnd: 0 }}
        />
    );
}
