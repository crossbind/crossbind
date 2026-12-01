import { EXTENSIONS_URL, INTEGRATIONS_URL, LIBRARIES_URL } from '../data.js';
import { normalizePath } from '../guide/nav.js';
import { useI18n } from '../i18n/context.jsx';
import { msg } from '../i18n/index.js';
import { isUnder, NavMenu } from './menu.jsx';

const ITEMS = [
    { label: msg('Libraries'), href: LIBRARIES_URL },
    { label: msg('Integrations'), href: INTEGRATIONS_URL },
    { label: msg('Extensions'), href: EXTENSIONS_URL },
];

export default function EcosystemMenu({ tokens, path, active }) {
    const { t, href } = useI18n();
    const here = normalizePath(path);
    const items = ITEMS.map((item) => ({ ...item, label: t(item.label), href: href(item.href), current: isUnder(here, normalizePath(item.href)) }));

    return <NavMenu tokens={tokens} label={t('Ecosystem')} active={active} items={items} />;
}
