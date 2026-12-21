import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CopyButton } from './CopyButton.tsx'

describe('CopyButton', () => {
  it('copie la valeur et confirme la copie', async () => {
    const user = userEvent.setup()
    render(<CopyButton value="moi@exemple.fr" />)

    await user.click(screen.getByRole('button', { name: "Copier l'adresse" }))

    expect(await navigator.clipboard.readText()).toBe('moi@exemple.fr')
    expect(screen.getByRole('button', { name: 'Adresse copiée' })).toBeInTheDocument()
  })

  it('invite à sélectionner l’adresse quand la copie échoue', async () => {
    const user = userEvent.setup()
    render(<CopyButton value="moi@exemple.fr" />)
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValueOnce(new Error('refusé'))

    await user.click(screen.getByRole('button', { name: "Copier l'adresse" }))

    expect(screen.getByRole('button', { name: /Copie impossible/ })).toBeInTheDocument()
  })
})
