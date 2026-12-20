import {
    EXTENSION_GROUP_LINKS, FEATURED_TOOLS, featuredLibraryNames, MORE_LIBRARIES, MORE_TOOLS, OTHER_LIBRARY_COUNT,
} from '../extensions/menu.js';
import { useI18n } from '../i18n/context.jsx';
import { localeOf, separatorsOf, translateCount } from '../i18n/index.js';
import { NavMenu } from './menu.jsx';

// The header's Extensions menu (extensions/menu.js): the catalog's groups, each with a line of what it holds.
export default function ExtensionsMenu({ tokens, label, active }) {
    const { lang, t, href } = useI18n();
    const list = (names) => names.join(separatorsOf(lang).list);
    const lines = {
        libraries: translateCount(lang, OTHER_LIBRARY_COUNT, MORE_LIBRARIES, {
            names: list(featuredLibraryNames()),
            count: OTHER_LIBRARY_COUNT.toLocaleString(localeOf(lang)),
        }),
        tools: t(MORE_TOOLS, { names: list(FEATURED_TOOLS.map(({ name }) => name)) }),
        services: t(MORE_TOOLS, { names: list(['Firebase', 'Stripe', 'Sentry']) }),
    };
    const items = EXTENSION_GROUP_LINKS.map((group) => ({ label: t(group.label), note: lines[group.id] ?? t(group.line), href: href(group.href) }));

    return <NavMenu tokens={tokens} label={label} active={active} items={items} />;
}
