// A page with nothing to show but a reason and what to do about it.
export default function Notice({ title, hint, children, role }) {
    return (
        <section className="blank" role={role}>
            <h1 tabIndex={-1}>{title}</h1>
            <p>{hint}</p>
            {children}
        </section>
    );
}
