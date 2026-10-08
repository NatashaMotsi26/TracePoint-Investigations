import { Link } from 'react-router-dom'

export default function CaseCard({ caseData }) {
    return (
        <article className="card">
            <h2>{caseData.caseName}</h2>
            <p><span className="badge">Status: {caseData.status}</span></p>
            <p>{caseData.description}</p>
            <div className="actions">
                <Link className="btn" to="/suspects">View Suspects</Link>
                <Link className="btn" to="/evidence">View Evidence</Link>
            </div>
        </article>
    )
}