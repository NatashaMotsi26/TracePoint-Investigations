import SuspectCard from './SuspectCard'

export default function SuspectList({ suspects, selectedSuspectId, onSelect }) {
    return (
        <div className="grid">
            {suspects.map((s) => (
                <SuspectCard
                    key={s.suspectID}
                    suspect={s}
                    isSelected={s.suspectID === selectedSuspectId}
                    onSelect={onSelect}
                />
            ))}
        </div>
    )
}