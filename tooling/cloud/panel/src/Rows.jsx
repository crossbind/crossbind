// The landing's rows: what it is at the left, what to do at the right, a hairline between two.
export const Rows = ({ children }) => <div className="rows">{children}</div>;

export function Row({ title, hint, children }) {
    return (
        <section className="row">
            <div>
                <h2>{title}</h2>
                <p>{hint}</p>
            </div>
            <div>{children}</div>
        </section>
    );
}
