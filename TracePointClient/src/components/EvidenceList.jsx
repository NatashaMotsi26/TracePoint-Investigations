import EvidenceCard from './EvidenceCard'

export default function EvidenceList({ evidence, onExamine }) {
    return (
        <div className="grid">
            {evidence.map((e) => (
                <EvidenceCard key={e.evidenceID} evidence={e} onExamine={onExamine} />
            ))}
        </div>
    )
}