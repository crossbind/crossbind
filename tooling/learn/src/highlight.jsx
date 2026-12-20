import { memo } from 'react';

// One alternation, one pass, so that a number inside a string or a quote inside a comment is no token of its own.
// The (?<!:) keeps a URL's // out of the comment rule, which would grey out the rest of the line.
const TOKEN = /(?<comment>(?<!:)\/\/[^\n]*)|(?<string>(?<quote>['"`])(?:\\.|(?!\k<quote>).)*?\k<quote>)|(?<keyword>\b(?:import|from|const|let|var|await|async|function|class|extends|new|return|if|else|export|default|public|useState|useEffect|std)\b)|(?<number>\b\d+\.?\d*\b)/g;

const TOKEN_COLOR = {
    comment: 'codeMuted',
    string: 'codeStr',
    keyword: 'codeKey',
    number: 'codeAccent',
};

// Elements, not markup: a page whose policy refuses inline styles takes the colours (tooling/cloud/panel), and the text
// needs no escaping. A line that did not change is not drawn again, so that typing in a long file stays quick.
const Line = memo(({ line, tokens }) => {
    const found = [...line.matchAll(TOKEN)];
    const parts = found.flatMap((match, i) => {
        const before = found[i - 1];
        const kind = Object.keys(TOKEN_COLOR).find((name) => match.groups[name] !== undefined);
        return [
            line.slice(before ? before.index + before[0].length : 0, match.index),
            <span key={match.index} style={{ color: tokens[TOKEN_COLOR[kind]] }}>{match[0]}</span>,
        ];
    });
    const last = found.at(-1);
    return <div>{line ? [...parts, line.slice(last ? last.index + last[0].length : 0)] : '\u00a0'}</div>;
});

export function highlight(raw, tokens) {
    return raw.split('\n').map((line, i) => <Line key={`${i}-${line}`} line={line} tokens={tokens} />);
}
