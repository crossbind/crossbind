import { EXAMPLES_URL, TUTORIAL_URL } from '../data.js';
import { guideHref, normalizePath } from '../guide/nav.js';
import { useI18n } from '../i18n/context.jsx';
import { msg } from '../i18n/index.js';
import { isUnder, NavMenu } from './menu.jsx';

const ITEMS = [
    { label: msg('Guide'), href: guideHref() },
    { label: msg('Tutorial'), href: TUTORIAL_URL },
    { label: msg('Examples'), href: EXAMPLES_URL },
];

export default function DocsMenu({ tokens, path, active }) {
    const { t, href } = useI18n();
    const here = normalizePath(path);
    const items = ITEMS.map((item) => ({ ...item, label: t(item.label), href: href(item.href), current: isUnder(here, normalizePath(item.href)) }));

    return <NavMenu tokens={tokens} label={t('Docs')} active={active} items={items} />;
}
