import { Pill } from '../components/ui.jsx';
import { useI18n } from '../i18n/context.jsx';
import { CHANNEL_LABEL, formatPublishedAt } from './format.js';

function MetaLink({
    tokens, href, external, children,
}) {
    return (
        <a
            href={href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noreferrer' : undefined}
            className="tap-target"
            style={{ color: tokens.accentText, textDecoration: 'underline', textUnderlineOffset: 3 }}
        >
            <span>
                {children}
                {external ? <> <span className="flips">↗</span></> : null}
            </span>
        </a>
    );
}

export default function ReleaseMeta({ tokens, release }) {
    const { lang, t } = useI18n();
    const channel = t(CHANNEL_LABEL[release.channel]);
    return (
        <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '8px 16px',
            margin: '-6px 0 22px',
            fontSize: 13.5,
            color: tokens.textDim,
        }}
        >
            <Pill tokens={tokens}>{release.prerelease ? t('{channel} · prerelease', { channel }) : channel}</Pill>
            <span>{t('Published {date}', { date: formatPublishedAt(release.publishedAt, lang) })}</span>
            <MetaLink tokens={tokens} href={release.npmUrl} external>npm</MetaLink>
            <MetaLink tokens={tokens} href={release.githubReleaseUrl} external>GitHub Release</MetaLink>
        </div>
    );
}
