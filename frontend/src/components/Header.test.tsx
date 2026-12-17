import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Header } from './Header.tsx'

describe('Header', () => {
  it('garde le menu mobile fermé au départ', () => {
    render(<Header name="Jeanne Dupont" />)
    expect(screen.getByRole('button', { name: 'Ouvrir le menu de navigation' })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
    expect(screen.queryByRole('navigation', { name: 'Navigation mobile' })).not.toBeInTheDocument()
  })

  it('ouvre puis referme le menu mobile avec le bouton', async () => {
    const user = userEvent.setup()
    render(<Header name="Jeanne Dupont" />)

    await user.click(screen.getByRole('button', { name: 'Ouvrir le menu de navigation' }))
    expect(screen.getByRole('navigation', { name: 'Navigation mobile' })).toBeVisible()
    const closeButton = screen.getByRole('button', { name: 'Fermer le menu de navigation' })
    expect(closeButton).toHaveAttribute('aria-expanded', 'true')

    await user.click(closeButton)
    expect(screen.queryByRole('navigation', { name: 'Navigation mobile' })).not.toBeInTheDocument()
  })

  it('referme le menu mobile quand on choisit un lien', async () => {
    const user = userEvent.setup()
    render(<Header name="Jeanne Dupont" />)

    await user.click(screen.getByRole('button', { name: 'Ouvrir le menu de navigation' }))
    const mobileNav = screen.getByRole('navigation', { name: 'Navigation mobile' })
    await user.click(within(mobileNav).getByRole('link', { name: 'Projets' }))

    expect(screen.queryByRole('navigation', { name: 'Navigation mobile' })).not.toBeInTheDocument()
  })
})
