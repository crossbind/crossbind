import { useState } from 'react';
import { BrowserMock, PhoneMock } from '../components/AppMockups.jsx';
import PromptShowcase, {
    CodeFrame, CodeWindow, ManualColumns, ManualStack, TerminalWindow,
} from '../components/PromptShowcase.jsx';
import Tabs from '../components/Tabs.jsx';
import { WrappedCode } from '../components/turbo.jsx';
import { useI18n } from '../i18n/context.jsx';
import { msg } from '../i18n/index.js';

// C++ and Rust in a project that has its build tool already: one crossbind() in that tool's config, each as its
// playbook in docs/playbooks/integration has it, and an import of a header or a .rs file. The C++ and the Rust are the
// playground's vectors and rustfile samples, cut down, in a React component as every home section's code is: the web
// page's, or under Metro the React Native app's screen.
const TOOLS = Object.freeze([
    {
        id: 'vite',
        label: 'Vite',
        file: 'vite.config.js',
        code: `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import crossbind from 'crossbind';

export default defineConfig({
    plugins: [react(), crossbind()],
});`,
    },
    {
        id: 'webpack',
        label: 'webpack',
        file: 'webpack.config.js',
        code: `import crossbind from 'crossbind';

export default {
    entry: './src/main.jsx',
    plugins: [crossbind()],
};`,
    },
    {
        id: 'rspack',
        label: 'Rspack',
        file: 'rspack.config.js',
        code: `import { defineConfig } from '@rspack/cli';
import crossbind from 'crossbind';

export default defineConfig({
    entry: { main: './src/main.jsx' },
    plugins: [crossbind()],
});`,
    },
    {
        id: 'rsbuild',
        label: 'Rsbuild',
        file: 'rsbuild.config.js',
        code: `import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import crossbind from 'crossbind';

export default defineConfig({
    plugins: [pluginReact(), crossbind()],
});`,
    },
    {
        id: 'rollup',
        label: 'Rollup',
        file: 'rollup.config.js',
        code: `import crossbind from 'crossbind';

export default {
    input: 'src/main.jsx',
    output: { file: 'dist/main.js', format: 'esm' },
    plugins: [crossbind()],
};`,
    },
    {
        id: 'esbuild',
        label: 'esbuild',
        file: 'build.mjs',
        code: `import * as esbuild from 'esbuild';
import crossbind from 'crossbind';

await esbuild.build({
    entryPoints: ['src/main.jsx'],
    bundle: true,
    outdir: 'dist',
    plugins: [crossbind()],
});`,
    },
    {
        id: 'next',
        label: 'Next.js',
        file: 'next.config.mjs',
        code: `import crossbind from 'crossbind';

const nextConfig = {};

export default crossbind(nextConfig);`,
    },
    {
        id: 'metro',
        label: 'Metro',
        file: 'metro.config.js',
        code: `const { getDefaultConfig } = require('@react-native/metro-config');
const crossbind = require('crossbind');

module.exports = crossbind(getDefaultConfig(__dirname));`,
    },
]);

const STATS_H = `#pragma once
#include <vector>

inline double mean(const std::vector<double> &values) {
    double sum = 0;
    for (const double value : values) sum += value;
    return values.empty() ? 0 : sum / values.size();
}`;

// What each page says is the app's, in the reader's language: its component holds the same words, a JSX expression in
// the place of the value. 20 °C is 68 °F, so no decimal mark takes a language's form.
const PAGE_TEXT = Object.freeze({
    stats: msg('Stats'),
    mean: msg('The mean of 3, 4 and 8 is {average}.'),
    weather: msg('Weather'),
    conversion: msg('20 °C is {fahrenheit} °F'),
});

// The app's component, the web page's or under Metro the React Native app's: a function that calls the native code once
// crossbind has loaded it, whose result the component shows under its heading.
const appJsx = ({
    kind, source, imports, call, body, state, heading, sentence,
}) => {
    const isNative = kind === 'native';
    const [wrapper, title, text] = isNative ? ['View', 'Text', 'Text'] : ['', 'h1', 'p'];
    const setter = `set${state[0].toUpperCase()}${state.slice(1)}`;
    return `import { useEffect, useState } from 'react';
${isNative ? "import { Text, View } from 'react-native';\n" : ''}import { initNative, ${imports} } from '${isNative ? './src' : '.'}/native/${source}';

async function ${call}() {
    await initNative();
    ${body.join('\n    ')}
}

export default function App() {
    const [${state}, ${setter}] = useState();
    useEffect(() => {
        ${call}().then(${setter});
    }, []);
    return (
        <${wrapper}>
            <${title}>${heading}</${title}>
            <${text}>${sentence}</${text}>
        </${wrapper}>
    );
}`;
};

const STATS = {
    source: 'stats.h',
    imports: 'mean',
    state: 'average',
    call: 'meanOfThree',
    body: ['return mean([3, 4, 8]);'],
};

const UNITS = {
    source: 'units.rs',
    imports: 'Celsius',
    state: 'fahrenheit',
    call: 'todayInFahrenheit',
    body: ['const today = await new Celsius(20);', 'return today.toFahrenheit();'],
};

const UNITS_RS = `pub struct Celsius {
    degrees: f64,
}

impl Celsius {
    pub fn new(degrees: f64) -> Self {
        Celsius { degrees }
    }

    pub fn to_fahrenheit(&self) -> f64 {
        self.degrees * 9.0 / 5.0 + 32.0
    }
}`;

// The tool's own commands run crossbind: its dev server builds the native code again when a source is saved. A .rs file
// takes the Rust extension, which crossbind add lists in crossbind.config.js (docs/api/rust.md, Requirement).
// A React Native app takes crossbind's React Native layer too, and pod install builds the iOS libraries.
const INSTALL = { comment: 'crossbind, beside your build tool', commands: ['npm install -D crossbind@beta'] };
const RUN = { comment: 'Your dev server and build, as before', commands: ['npm run dev', 'npm run build'] };
const RUST = { comment: "Rust's layer, listed in crossbind.config.js", commands: ['npx crossbind add @crossbind/extension-rust'] };
const NATIVE_INSTALL = {
    comment: 'crossbind and its React Native layer',
    commands: [
        'npm install -D crossbind@beta',
        'npm install @crossbind/extension-react-native@beta @crossbind/extension-react-native-ios@beta @crossbind/core-embind-jsi@beta',
    ],
};
const NATIVE_PODS = { comment: 'The iOS pods, which build the native code', commands: ['cd ios && pod install && cd ..'] };
const NATIVE_RUN = { comment: 'Your app, as before', commands: ['npm run ios', 'npm run android'] };
const STEPS = Object.freeze({
    cpp: { web: [INSTALL, RUN], native: [NATIVE_INSTALL, NATIVE_PODS, NATIVE_RUN] },
    rust: { web: [INSTALL, RUST, RUN], native: [NATIVE_INSTALL, RUST, NATIVE_PODS, NATIVE_RUN] },
});

// What a prompt shows with each kind of build tool: Metro builds a React Native app, the others a web page.
const NATIVE_TOOL = 'metro';
const appFile = (kind) => (kind === 'native' ? 'App.jsx' : 'src/App.jsx');
const PHONE_TOP_HEIGHT = 160;

// The build tool's config: a tab per tool over a window with the chosen one's config. Every config stays in the window's
// one grid cell, so choosing another keeps its height. Both prompts show it, with one choice; a variant takes `inherit`,
// not `visible`, so the hidden prompt's stays hidden.
function ToolConfig({
    tokens, panelId, active, onSelect,
}) {
    const { t } = useI18n();
    const { file } = TOOLS.find((tool) => tool.id === active);

    return (
        <div style={{ display: 'grid', gridTemplateRows: 'auto 1fr', minWidth: 0 }}>
            <Tabs tokens={tokens} label={t('Build tool')} tabs={TOOLS} panelId={panelId} active={active} onSelect={onSelect} style={{ flexWrap: 'wrap' }} />
            <CodeFrame tokens={tokens} title={file}>
                <div
                    role="tabpanel"
                    id={panelId}
                    aria-labelledby={`${panelId}-${active}`}
                    style={{
                        flex: 1, display: 'grid', padding: '14px 16px', fontFamily: tokens.mono, fontSize: 12.5, lineHeight: 1.65, color: tokens.codeText,
                    }}
                >
                    {TOOLS.map((tool) => (
                        <div key={tool.id} style={{ gridArea: '1 / 1', minWidth: 0, visibility: tool.id === active ? 'inherit' : 'hidden' }}>
                            <WrappedCode code={tool.code} syntax={tokens} />
                        </div>
                    ))}
                </div>
            </CodeFrame>
        </div>
    );
}

function Page({ tokens, heading, children }) {
    return (
        <>
            <div style={{ fontSize: 22, fontWeight: 600, marginBottom: 12, color: tokens.text }}>{heading}</div>
            <div style={{ fontSize: 15, lineHeight: 1.6, color: tokens.textDim }}>{children}</div>
        </>
    );
}

// A React Native app's screen: the top of a phone, as tall as the web page's window it takes the place of.
function PhoneTop({ tokens, heading, children }) {
    const fade = 'linear-gradient(to bottom, #000 60%, transparent)';
    return (
        <div style={{
            height: PHONE_TOP_HEIGHT, overflow: 'hidden', display: 'flex', justifyContent: 'center', paddingTop: 2, maskImage: fade, WebkitMaskImage: fade,
        }}
        >
            <PhoneMock tokens={tokens} heading={heading}>
                <div style={{ fontSize: 13, lineHeight: 1.5, color: tokens.textDim }}>{children}</div>
            </PhoneMock>
        </div>
    );
}

// The result, for a web page or, under Metro, for a React Native app. Both stay in one grid cell, so the tool tabs under
// them keep their place; the files below follow the choice and may grow with it.
function Result({
    tokens, kind, heading, children,
}) {
    const variants = [
        ['web', (
            <BrowserMock tokens={tokens} address="localhost:5173" height="auto">
                <Page tokens={tokens} heading={heading}>{children}</Page>
            </BrowserMock>
        )],
        ['native', <PhoneTop tokens={tokens} heading={heading}>{children}</PhoneTop>],
    ];
    return (
        <div style={{ display: 'grid', minWidth: 0 }}>
            {variants.map(([id, node]) => (
                <div key={id} style={{ gridArea: '1 / 1', display: 'grid', minWidth: 0, visibility: id === kind ? 'inherit' : 'hidden' }}>{node}</div>
            ))}
        </div>
    );
}

export default function Project({ tokens }) {
    const { t } = useI18n();
    const [tool, setTool] = useState(TOOLS[0].id);
    const kind = tool === NATIVE_TOOL ? 'native' : 'web';
    const setup = (prompt) => (
        <ManualStack>
            <ToolConfig tokens={tokens} panelId={`project-${prompt}-tool`} active={tool} onSelect={setTool} />
            <TerminalWindow tokens={tokens} steps={STEPS[prompt][kind]} />
        </ManualStack>
    );

    return (
        <PromptShowcase
            tokens={tokens}
            id="project"
            title={msg('C++ and Rust in the project you have.')}
            lede={msg('Add crossbind() to your build tool\'s config, then import a C++ header or a Rust file: crossbind writes the bindings and their TypeScript types, and rebuilds when you save.')}
            prompts={[
                {
                    id: 'cpp',
                    prompt: msg('Use my C++ code in my React app.'),
                    result: <Result tokens={tokens} kind={kind} heading={t(PAGE_TEXT.stats)}>{t(PAGE_TEXT.mean, { average: 5 })}</Result>,
                    manual: (
                        <ManualColumns columns="minmax(0, 1fr) minmax(0, 1fr)">
                            {setup('cpp')}
                            <ManualStack>
                                <CodeWindow tokens={tokens} title="src/native/stats.h" code={STATS_H} />
                                <CodeWindow
                                    tokens={tokens}
                                    title={appFile(kind)}
                                    code={appJsx({
                                        kind, ...STATS, heading: t(PAGE_TEXT.stats), sentence: t(PAGE_TEXT.mean),
                                    })}
                                />
                            </ManualStack>
                        </ManualColumns>
                    ),
                },
                {
                    id: 'rust',
                    prompt: msg('Use Rust in my JavaScript project.'),
                    result: <Result tokens={tokens} kind={kind} heading={t(PAGE_TEXT.weather)}>{t(PAGE_TEXT.conversion, { fahrenheit: 68 })}</Result>,
                    manual: (
                        <ManualColumns columns="minmax(0, 1fr) minmax(0, 1fr)">
                            {setup('rust')}
                            <ManualStack>
                                <CodeWindow tokens={tokens} title="src/native/units.rs" code={UNITS_RS} />
                                <CodeWindow
                                    tokens={tokens}
                                    title={appFile(kind)}
                                    code={appJsx({
                                        kind, ...UNITS, heading: t(PAGE_TEXT.weather), sentence: t(PAGE_TEXT.conversion),
                                    })}
                                />
                            </ManualStack>
                        </ManualColumns>
                    ),
                },
            ]}
        />
    );
}
