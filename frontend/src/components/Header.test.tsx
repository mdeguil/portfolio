import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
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

  describe('section en cours', () => {
    const scrollHeight = Object.getOwnPropertyDescriptor(Element.prototype, 'scrollHeight')

    afterEach(() => {
      vi.restoreAllMocks()
      window.scrollY = 0
      if (scrollHeight) Object.defineProperty(Element.prototype, 'scrollHeight', scrollHeight)
    })

    // jsdom ne calcule pas de mise en page : on fixe la position du haut de chaque section.
    function renderWithSections(tops: Record<string, number>) {
      const result = render(
        <>
          <Header name="Jeanne Dupont" />
          <section id="projets">Projets</section>
          <section id="contact">Contact</section>
        </>,
      )
      for (const [id, top] of Object.entries(tops)) {
        vi.spyOn(result.container.querySelector(`#${id}`)!, 'getBoundingClientRect').mockReturnValue({
          top,
        } as DOMRect)
      }
      fireEvent(window, new Event('resize'))
      return result
    }

    const mainNav = () => screen.getByRole('navigation', { name: 'Navigation principale' })
    const link = (name: string) => within(mainNav()).getByRole('link', { name })

    it('ne signale aucun lien en haut de page', async () => {
      renderWithSections({ projets: 900, contact: 1800 })
      await waitFor(() => expect(link('Projets')).not.toHaveAttribute('aria-current'))
      expect(link('Contact')).not.toHaveAttribute('aria-current')
    })

    it('signale la dernière section qui a passé le milieu de l’écran', async () => {
      renderWithSections({ projets: 100, contact: 900 })
      await waitFor(() => expect(link('Projets')).toHaveAttribute('aria-current', 'location'))
      expect(link('Contact')).not.toHaveAttribute('aria-current')
    })

    it('signale la dernière section quand on est tout en bas de la page', async () => {
      Object.defineProperty(Element.prototype, 'scrollHeight', { configurable: true, value: 2000 })
      window.scrollY = 2000 - window.innerHeight
      renderWithSections({ projets: -500, contact: 600 })
      await waitFor(() => expect(link('Contact')).toHaveAttribute('aria-current', 'location'))
      expect(link('Projets')).not.toHaveAttribute('aria-current')
    })
  })
})
