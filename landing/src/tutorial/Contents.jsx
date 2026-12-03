import { Fragment } from 'react';
import { SideHeading, SideLink } from '../components/side.jsx';
import { useI18n } from '../i18n/context.jsx';
import { contentsColumns } from '../../../tooling/learn/src/sections.js';

// The tutorial's contents: every step under its section, numbered, so a reader sees all there is and jumps to any of
// it. TutorialPage.jsx puts the list beside the lesson on a wide screen and inside the step menu on a narrower one,
// there in `columns` of about the same height. Its rows sit closer than the guide's, so the whole course shows at
// once.

const HEADING = { margin: '10px 0 3px' };
const FIRST_HEADING = { margin: '0 0 3px' };
const LINK = { paddingBlock: 2, paddingInline: '10px 0' };
const CURRENT = { ...LINK, fontWeight: 600 };

function Sections({ tokens, sections, path }) {
    const { t, href } = useI18n();
    return sections.map((section, index) => (
        <Fragment key={section.label}>
            <SideHeading tokens={tokens} number={section.number} style={index === 0 ? FIRST_HEADING : HEADING}>{t(section.label)}</SideHeading>
            {section.pages.map((page) => (
                <SideLink key={page.path} tokens={tokens} href={href(page.href)} label={t(page.title)} number={page.number} active={page.path === path} style={page.path === path ? CURRENT : LINK} />
            ))}
        </Fragment>
    ));
}

export default function Contents({
    tokens, sections, path, columns = 1,
}) {
    if (columns === 1) return <Sections tokens={tokens} sections={sections} path={path} />;
    const filled = contentsColumns(sections, columns).filter((column) => column.length > 0);
    return (
        <div className="tutorial-contents" style={{ '--columns': filled.length }}>
            {filled.map((column) => (
                <div key={column[0].label} style={{ display: 'flex', flexDirection: 'column' }}>
                    <Sections tokens={tokens} sections={column} path={path} />
                </div>
            ))}
        </div>
    );
}
