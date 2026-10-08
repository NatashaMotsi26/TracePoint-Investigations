import { useState } from 'react'
import { getSuspects, postInvestigation } from '../api'
import { useApi } from '../useApi'
import InvestigationForm from '../components/InvestigationForm'

const CASE_ID = 1

export default function InvestigationPage({ selectedSuspectId, onSuspectChange }) {
    const { data: suspects, error, loading } = useApi(getSuspects)
    const [submitted, setSubmitted] = useState(false)

    async function handleSubmit({ suspectId, conclusion }) {
        await postInvestigation({ caseID: CASE_ID, suspectID: suspectId, conclusion })
        setSubmitted(true)
    }

    if (loading) return <p>Loading...</p>
    if (error) return <p role="alert" className="error">Could not load suspects: {error}</p>

    if (submitted) {
        return (
            <section className="card success" role="status">
                <h2>Investigation Submitted Successfully</h2>
                <p>Your investigation has been recorded by TracePoint Investigations.</p>
            </section>
        )
    }

    return (
        <>
            <h2>Submit Investigation</h2>
            <InvestigationForm
                suspects={suspects}
                selectedSuspectId={selectedSuspectId}
                onSuspectChange={onSuspectChange}
                onSubmit={handleSubmit}
            />
        </>
    )
}