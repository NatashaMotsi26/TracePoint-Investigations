import { validateInvestigation } from '../validation'

test('cannot submit when no suspect is selected', () => {
    const errors = validateInvestigation({ suspectId: null, conclusion: 'Jamie did it, see the log.' })
    expect(errors.suspect).toBeDefined()
})

test('cannot submit when conclusion is empty', () => {
    const errors = validateInvestigation({ suspectId: 2, conclusion: '   ' })
    expect(errors.conclusion).toBeDefined()
})

test('valid investigation passes validation', () => {
    const errors = validateInvestigation({ suspectId: 2, conclusion: 'Jamie access card used at 23:41.' })
    expect(errors).toEqual({})
})