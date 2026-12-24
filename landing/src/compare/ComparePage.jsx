import { Fragment } from 'react';
import { SideHeading, SideLink } from '../components/side.jsx';
import DocLayout from '../docs/DocLayout.jsx';
import Article from '../guide/Article.jsx';
import { inline } from '../../../tooling/learn/src/inline.jsx';
import { useI18n } from '../i18n/context.jsx';
import COMPARE, { COMPARE_GROUPS } from './index.js';

// Every comparison in the doc shell (docs/DocLayout.jsx), with all of them in the sidebar.
function CompareList({ tokens, path }) {
    const { t, href } = useI18n();
    return (
        <>
            <SideLink tokens={tokens} href={href(COMPARE.href)} label={t('All tools')} active={path === COMPARE.path} style={{ marginBlockStart: 18 }} />
            {COMPARE_GROUPS.map(({ label, pages }) => (
                <Fragment key={label}>
                    <SideHeading tokens={tokens}>{t(label)}</SideHeading>
                    {pages.map(({ compare: { tool }, ...page }) => (
                        <SideLink key={page.path} tokens={tokens} href={href(page.href)} label={tool ? t('vs {tool}', { tool }) : t(page.title)} active={page.path === path} />
                    ))}
                </Fragment>
            ))}
        </>
    );
}

export default function ComparePage({ tokens, page }) {
    const { t } = useI18n();
    return (
        <DocLayout
            tokens={tokens}
            menu={{ text: t('Compare'), label: t('Compare menu, {title}', { title: page.title }) }}
            side={<CompareList tokens={tokens} path={page.path} />}
            wide
        >
            <h1 style={{ fontSize: 'clamp(30px, 4.5vw, 44px)', fontWeight: 600, letterSpacing: -1.5, lineHeight: 1.1, margin: '0 0 14px', color: tokens.text }}>{page.title}</h1>
            <p style={{ fontSize: 16.5, lineHeight: 1.65, color: tokens.textDim, margin: '0 0 14px' }}>{inline(page.lede, tokens)}</p>
            <Article tokens={tokens} blocks={page.blocks} />
        </DocLayout>
    );
}
