import { render } from 'preact';
import { useState } from 'react';
import Learn from './Learn.jsx';
import Playground from './Playground.jsx';
import Settings from './Settings.jsx';
import { AREAS, followTheme } from './parts.js';
import './styles.css';

// The app's own page: its areas as tabs under a phone's screen and a sidebar on a desktop, Learn first. Each area
// keeps its state while another shows. The page reads nothing of its own address.
const VIEWS = Object.freeze({ Learn, Playground, Settings });

function App() {
    const [area, setArea] = useState(AREAS[0]);
    return (
        <>
            {AREAS.map((name) => {
                const View = VIEWS[name];
                return <main key={name} class="view" aria-label={name} hidden={name !== area}><View /></main>;
            })}
            <nav class="areas" aria-label="Areas">
                <div class="brand">crossbind</div>
                {AREAS.map((name) => (
                    <button key={name} type="button" aria-current={name === area ? 'page' : undefined} onClick={() => setArea(name)}>{name}</button>
                ))}
            </nav>
        </>
    );
}

followTheme(document.documentElement, matchMedia('(prefers-color-scheme: dark)'));
render(<App />, document.getElementById('root'));
if (__APP_E2E__) import('../e2e/flow.js');
