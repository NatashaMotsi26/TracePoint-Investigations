import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import InvestigationForm from '../components/InvestigationForm'

const suspects = [
    { suspectID: 1, name: 'Alex Morgan' },
    { suspectID: 2, name: 'Jamie Smith' },
]

test('shows an error and does not submit when no suspect is selected', async () => {
    const onSubmit = vi.fn()
    render(<InvestigationForm suspects={suspects} selectedSuspectId={null} onSuspectChange={() => { }} onSubmit={onSubmit} />)
    await userEvent.type(screen.getByLabelText(/conclusion/i), 'A long enough conclusion.')
    await userEvent.click(screen.getByRole('button', { name: /submit investigation/i }))
    expect(screen.getByText(/please select a suspect/i)).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
})

test('submits when the form is valid', async () => {
    const onSubmit = vi.fn().mockResolvedValue()
    render(<InvestigationForm suspects={suspects} selectedSuspectId={2} onSuspectChange={() => { }} onSubmit={onSubmit} />)
    await userEvent.type(screen.getByLabelText(/conclusion/i), 'Jamie access card used at 23:41.')
    await userEvent.click(screen.getByRole('button', { name: /submit investigation/i }))
    expect(onSubmit).toHaveBeenCalledWith({ suspectId: 2, conclusion: 'Jamie access card used at 23:41.' })
})