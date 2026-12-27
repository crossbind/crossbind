import { useState } from 'react';
import CommandChip from '../components/CommandChip.jsx';
import Tabs from '../components/Tabs.jsx';
import { primaryButtonStyle } from '../components/ui.jsx';
import { PLAYGROUND_URL, TUTORIAL_URL } from '../data.js';
import { useI18n } from '../i18n/context.jsx';
import { APP_DOWNLOADS } from './lab.js';
import desktop from './lab/learn.webp';
import phone from './lab/playground.webp';
import './lab.css';

// The app's Learn lesson and Playground, captured at desktop and phone widths.
function Screens() {
    return (
        <div className="lab-screens ltr" aria-hidden="true">
            <div className="lab-window">
                <div><i /><i /><i /></div>
                <img src={desktop} alt="" width="2240" height="1340" />
            </div>
            <div className="lab-phone">
                <img src={phone} alt="" width="720" height="1324" />
            </div>
        </div>
    );
}

function Launch({ tokens, page }) {
    const [heading, login, { tabs }, open] = page.blocks;
    const [active, setActive] = useState(tabs[0].id);
    const [instructions, command] = tabs.find((tab) => tab.id === active).blocks;
    return (
        <section className="lab-launch" aria-labelledby={heading.id}>
            <div>
                <h2 id={heading.id}>{heading.text}</h2>
                <p>{page.lede}</p>
                <CommandChip tokens={tokens} command={login.code} />
            </div>
            <div>
                <Tabs
                    tokens={tokens}
                    tabs={tabs}
                    label={heading.text}
                    active={active}
                    onSelect={setActive}
                    panelId="lab-mode"
                    style={{ flexWrap: 'wrap', marginBottom: 16 }}
                    tabStyle={() => ({ fontFamily: tokens.sans, fontSize: 15, fontWeight: 500, padding: '7px 12px' })}
                />
                <div role="tabpanel" id="lab-mode" aria-labelledby={`lab-mode-${active}`}>
                    <p>{instructions.text}</p>
                    <CommandChip key={active} tokens={tokens} command={command.code} />
                </div>
                <p>{open.text}</p>
            </div>
        </section>
    );
}

export default function LabPage({ tokens, page }) {
    const { t, href } = useI18n();
    const [brand, product] = page.title.split(' ');
    const [learn, lesson, playground, samples] = page.blocks.slice(-4);
    const systems = Object.entries(APP_DOWNLOADS);
    const coming = systems.filter(([, url]) => !url);
    return (
        <main
            id="content"
            className="lab-page"
            style={{
                '--lab-dim': tokens.textDim,
                '--lab-line': tokens.borderStrong,
                '--lab-band': tokens.band,
                '--lab-accent': tokens.accentDisplay,
                '--lab-link': tokens.accentText,
            }}
        >
            <section className="lab-hero">
                <div>
                    <h1 dir="ltr">{brand} <span>{product}</span></h1>
                    <p>{page.description}</p>
                    <div className="lab-actions">
                        <a className="tap-target" href="#start" style={primaryButtonStyle(tokens)}>{page.blocks[0].text} ↓</a>
                        <a className="tap-target" href={href(PLAYGROUND_URL)}>{t('Try in Playground →')}</a>
                    </div>
                    <div className="lab-availability">
                        <ul className="lab-systems">
                            {systems.filter(([, url]) => url).map(([os, url]) => (
                                <li key={os}><a className="tap-target" href={url}>{os}</a></li>
                            ))}
                        </ul>
                        {coming.length > 0 && (
                            <div className="lab-coming">
                                <strong>{t('Coming soon')}</strong>
                                <ul className="lab-systems">{coming.map(([os]) => <li key={os}>{os}</li>)}</ul>
                            </div>
                        )}
                    </div>
                </div>
                <Screens />
            </section>
            <Launch tokens={tokens} page={page} />
            <div className="lab-more">
                <section>
                    <h2 id={learn.id}>{learn.text}</h2>
                    <p>{lesson.text}</p>
                    <a className="tap-target" href={href(TUTORIAL_URL)}>{t('Tutorial')} <span className="flips">→</span></a>
                </section>
                <section>
                    <h2 id={playground.id}>{playground.text}</h2>
                    <p>{samples.text}</p>
                    <a className="tap-target" href={href(PLAYGROUND_URL)}>{t('Try in Playground →')}</a>
                </section>
            </div>
        </main>
    );
}
