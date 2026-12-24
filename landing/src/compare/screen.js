// The sample of the comparisons with tools that draw the screen themselves: a field for a name, and a greeting that
// follows it, in each tool's own components.
const code = (file, text) => ({ type: 'code', file, code: text.trim() });

export const CROSSBIND = [
    code('src/main.jsx', `
import { useState } from 'react';
import { createRoot } from 'react-dom/client';

function App() {
  const [name, setName] = useState('');
  return (
    <main>
      <input
        placeholder="Your name"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <p>Hello, {name}!</p>
    </main>
  );
}

const root = document.querySelector('#root');
createRoot(root).render(<App />);`),
    code('index.html', `
<div id="root"></div>
<script type="module" src="/src/main.jsx"></script>`),
];

export const EXPO = [
    code('src/app/index.tsx', `
import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';

export default function App() {
  const [name, setName] = useState('');
  return (
    <View>
      <TextInput
        placeholder="Your name"
        value={name}
        onChangeText={setName}
      />
      <Text>Hello, {name}!</Text>
    </View>
  );
}`),
];

export const NITRO_UI = [
    code('src/App.tsx', `
import { useState } from 'react';
import { Text, TextInput, View } from 'nitro-ui-renderer';

export function App() {
  const [name, setName] = useState('');
  return (
    <View layout={{ flex: 1, padding: 20 }}>
      <TextInput
        placeholder="Your name"
        onTextChanged={(change) => setName(change.text)}
      />
      <Text>{\`Hello, \${name}!\`}</Text>
    </View>
  );
}`),
];

export const EXACT = [
    code('app.contract', `
component App:
  state name = ""
  action typeName(v: string):
    name = v
  view:
    column gap=12 padding=16:
      input value=name input=typeName
        placeholder="Your name" aria-label="Your name"
      text \`Hello, \${name}!\``),
];

export const ONE = [
    code('components/Home.tsx', `
import { useState } from 'react';

export default function Home() {
  const [name, setName] = useState('');
  return (
    <main>
      <input
        placeholder="Your name"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <p>Hello, {name}!</p>
    </main>
  );
}`),
];

export const NATIVE_SHELL = [
    code('App.tsx', `
import { mount, signal, Text, View } from 'nsh';
import { Input } from 'nsh/base';
import { Window } from 'nsh/desktop';

function App() {
  const name = signal('');
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Input
        placeholder="Your name"
        value={name()}
        onChange={({ value }) => name.set(value)}
      />
      <Text>{\`Hello, \${name()}!\`}</Text>
    </View>
  );
}

mount(() => <Window id="main">{App}</Window>);`),
];
