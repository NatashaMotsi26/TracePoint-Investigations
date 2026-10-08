export default function EvidenceCard({ evidence, onExamine }) {
    return (
        <article className="card">
            <span className="tag">EXHIBIT #{evidence.evidenceID}</span>
            <h3>{evidence.title}</h3>
            <p className="muted">Location: {evidence.location}</p>
            <button className="btn" onClick={() => onExamine(evidence.evidenceID)}>
                Examine Evidence
            </button>
        </article>
    )
}