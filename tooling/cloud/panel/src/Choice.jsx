// One of a few choices, as a card with its name and what it means.
export default function Choice({ name, value, checked, title, hint, onChange }) {
    return (
        <label className="choice">
            <input type="radio" name={name} value={value} checked={checked} onChange={onChange} />
            <span><b>{title}</b><small>{hint}</small></span>
        </label>
    );
}
