import { useState } from 'react'
import { getEvidence, getEvidenceById } from '../api'
import { useApi } from '../useApi'
import EvidenceList from '../components/EvidenceList'

export default function EvidencePage() {
    const { data, error, loading } = useApi(getEvidence)
    const [selected, setSelected] = useState(null)
    const [detailError, setDetailError] = useState('')

    async function examine(id) {
        setDetailError('')
        try { setSelected(await getEvidenceById(id)) }
        catch { setDetailError('Could not load that evidence.') }
    }

    if (loading) return <p>Loading evidence...</p>
    if (error) return <p role="alert" className="error">Could not load evidence: {error}</p>

    return (
        <>
            <h2>Evidence</h2>
            <EvidenceList evidence={data} onExamine={examine} />
            {detailError && <p role="alert" className="error">{detailError}</p>}
            {selected && (
                <aside className="card detail" aria-live="polite">
                    <h3>{selected.title}</h3>
                    <p className="muted">Location: {selected.location}</p>
                    <p>{selected.description}</p>
                    <button className="btn" onClick={() => setSelected(null)}>Close</button>
                </aside>
            )}
        </>
    )
}