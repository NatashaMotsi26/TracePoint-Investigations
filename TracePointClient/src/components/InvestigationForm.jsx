import { useState } from 'react'
import { validateInvestigation } from '../validation'

export default function InvestigationForm({ suspects, selectedSuspectId, onSuspectChange, onSubmit }) {
    const [conclusion, setConclusion] = useState('')
    const [errors, setErrors] = useState({})
    const [submitting, setSubmitting] = useState(false)
    const [submitError, setSubmitError] = useState('')

    async function handleSubmit(e) {
        e.preventDefault()
        setSubmitError('')
        const found = validateInvestigation({ suspectId: selectedSuspectId, conclusion })
        setErrors(found)
        if (Object.keys(found).length > 0) return

        setSubmitting(true)
        try {
            await onSubmit({ suspectId: selectedSuspectId, conclusion: conclusion.trim() })
        } catch (err) {
            setSubmitError(err.message)
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <form className="card form" onSubmit={handleSubmit} noValidate>
            <label htmlFor="suspect">Suspect</label>
            <select
                id="suspect"
                value={selectedSuspectId ?? ''}
                onChange={(e) => onSuspectChange(e.target.value ? Number(e.target.value) : null)}
            >
                <option value="">-- Select a suspect --</option>
                {suspects.map((s) => (
                    <option key={s.suspectID} value={s.suspectID}>{s.name}</option>
                ))}
            </select>
            {errors.suspect && <p role="alert" className="error">{errors.suspect}</p>}

            <label htmlFor="conclusion">Conclusion</label>
            <textarea
                id="conclusion"
                rows={6}
                value={conclusion}
                onChange={(e) => setConclusion(e.target.value)}
                placeholder="Explain why this suspect is the most likely culprit..."
            />
            {errors.conclusion && <p role="alert" className="error">{errors.conclusion}</p>}
            {submitError && <p role="alert" className="error">{submitError}</p>}

            <button className="btn primary" type="submit" disabled={submitting}>
                {submitting ? 'Submitting...' : 'SUBMIT INVESTIGATION'}
            </button>
        </form>
    )
}