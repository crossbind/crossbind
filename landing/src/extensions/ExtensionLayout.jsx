import { Fragment } from 'react';
import { SideHeading, SideLink } from '../components/side.jsx';
import DocLayout from '../docs/DocLayout.jsx';
import { useI18n } from '../i18n/context.jsx';
import { CATALOG_GROUPS } from '../pages/extensions.js';
import { EXTENSION_GROUP_LINKS } from './menu.js';

// A library's or an extension's page in the doc shell (docs/DocLayout.jsx): the catalog's four groups at the top of the
// sidebar, the page's group under them by category, each with its libraries or extensions, and the page's headings
// as On this page. A community package has no page here, so its row is left out.
function GroupSide({ tokens, group, path }) {
    const { t, href } = useI18n();
    const { categories } = CATALOG_GROUPS.find(({ id }) => id === group);
    return categories.map((category) => {
        const rows = category.rows.filter((row) => row.kind !== 'community');
        if (rows.length === 0) return null;
        return (
            <Fragment key={category.id}>
                <SideHeading tokens={tokens}>{t(category.label)}</SideHeading>
                {rows.map((row) => (
                    <SideLink key={row.href} tokens={tokens} href={href(row.href)} label={row.name} active={row.href === `${path}/`} />
                ))}
            </Fragment>
        );
    });
}

export default function ExtensionLayout({
    tokens, page, group, children,
}) {
    const { t } = useI18n();
    const headings = page.blocks.filter((block) => block.type === 'h2' && block.id);
    return (
        <DocLayout
            tokens={tokens}
            path={page.path}
            switcher={{ label: t('Extensions'), items: EXTENSION_GROUP_LINKS, current: group }}
            menu={{ text: t('Extensions'), label: t('Extensions menu, {title}', { title: page.title }) }}
            side={<GroupSide tokens={tokens} group={group} path={page.path} />}
            headings={headings}
        >
            {children}
        </DocLayout>
    );
}
