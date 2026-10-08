const BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:5080'

async function get(path) {
    const res = await fetch(`${BASE}${path}`)
    if (!res.ok) throw new Error(`Request failed (${res.status})`)
    return res.json()
}

export const getCase = (id) => get(`/api/cases/${id}`)
export const getSuspects = () => get('/api/suspects')
export const getEvidence = () => get('/api/evidence')
export const getEvidenceById = (id) => get(`/api/evidence/${id}`)

export async function postInvestigation(data) {
    const res = await fetch(`${BASE}/api/investigations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error('Could not submit the investigation. Please try again.')
    return res.json()
}