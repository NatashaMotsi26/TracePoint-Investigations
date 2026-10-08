import { Link } from 'react-router-dom'
import { getSuspects } from '../api'
import { useApi } from '../useApi'
import SuspectList from '../components/SuspectList'

export default function SuspectsPage({ selectedSuspectId, onSelect }) {
    const { data, error, loading } = useApi(getSuspects)
    if (loading) return <p>Loading suspects...</p>
    if (error) return <p role="alert" className="error">Could not load suspects: {error}</p>
    return (
        <>
            <h2>Suspects</h2>
            <SuspectList suspects={data} selectedSuspectId={selectedSuspectId} onSelect={onSelect} />
            {selectedSuspectId && (
                <p><Link className="btn primary" to="/investigation">Continue to Investigation</Link></p>
            )}
        </>
    )
}