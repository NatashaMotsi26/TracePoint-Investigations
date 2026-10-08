import { getCase } from '../api'
import { useApi } from '../useApi'
import CaseCard from '../components/CaseCard'

export default function CasePage() {
    const { data, error, loading } = useApi(() => getCase(1))
    if (loading) return <p>Loading case...</p>
    if (error) return <p role="alert" className="error">Could not load the case: {error}</p>
    return <CaseCard caseData={data} />
}