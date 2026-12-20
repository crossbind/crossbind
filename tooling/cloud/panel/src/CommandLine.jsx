import Icon from './Icon.jsx';
import { useCopy } from './useCopy.js';
import { words } from './words.js';

// An address or a command to take elsewhere: select it, or copy it whole.
export default function CommandLine({ label, text }) {
    const { isCopied, copy } = useCopy(text);
    return (
        <div className="command">
            <pre tabIndex={0} aria-label={label}>{text}</pre>
            <button type="button" onClick={copy}>
                <Icon name={isCopied ? 'check' : 'copy'} size={14} />
                <span aria-live="polite">{isCopied ? words.copied : words.copy}</span>
            </button>
        </div>
    );
}
