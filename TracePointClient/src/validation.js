export function validateInvestigation({ suspectId, conclusion }) {
    const errors = {}
    if (!suspectId) errors.suspect = 'Please select a suspect.'
    if (!conclusion || !conclusion.trim()) errors.conclusion = 'Please enter your conclusion.'
    else if (conclusion.trim().length < 10) errors.conclusion = 'Conclusion must be at least 10 characters.'
    return errors
}