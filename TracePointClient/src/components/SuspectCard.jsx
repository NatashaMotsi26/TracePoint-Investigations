export default function SuspectCard({ suspect, isSelected, onSelect }) {
    const initials = suspect.name.split(' ').map((n) => n[0]).join('')
    return (
        <article className={`card ${isSelected ? 'selected' : ''}`}>
            <div className="avatar" aria-hidden="true">{initials}</div>
            <h3>{suspect.name}</h3>
            <p className="muted">{suspect.occupation}</p>
            <p>{suspect.description}</p>
            <button className="btn" onClick={() => onSelect(suspect.suspectID)} aria-pressed={isSelected}>
                {isSelected ? 'Selected ✓' : 'Select Suspect'}
            </button>
        </article>
    )
}