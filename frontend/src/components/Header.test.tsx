import { act, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { setSoundEnabled } from '../utils/sound.ts'
import { Header } from './Header.tsx'

describe('Header', () => {
  afterEach(() => {
    setSoundEnabled(false)
    window.localStorage.clear()
  })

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

  it('active puis coupe les effets sonores, coupés au départ', async () => {
    const user = userEvent.setup()
    render(<Header name="Jeanne Dupont" />)
    const toggle = screen.getByRole('button', { name: 'Effets sonores' })
    expect(toggle).toHaveAttribute('aria-pressed', 'false')

    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-pressed', 'true')

    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-pressed', 'false')
  })

  describe('section en cours', () => {
    const scrollHeight = Object.getOwnPropertyDescriptor(Element.prototype, 'scrollHeight')

    afterEach(() => {
      vi.restoreAllMocks()
      window.scrollY = 0
      if (scrollHeight) Object.defineProperty(Element.prototype, 'scrollHeight', scrollHeight)
    })

    // jsdom ne calcule pas de mise en page : on fixe la position du haut de chaque section,
    // avant le rendu pour que le premier calcul du hook (au montage) parte des bonnes positions.
    // `tops` est lu à chaque appel : le modifier simule un défilement.
    function renderWithSections(tops: Record<string, number>) {
      const getBoundingClientRect = Element.prototype.getBoundingClientRect
      vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (this: Element) {
        return this.id in tops ? ({ top: tops[this.id] } as DOMRect) : getBoundingClientRect.call(this)
      })
      return render(
        <>
          <Header name="Jeanne Dupont" />
          <section id="projets">Projets</section>
          <section id="contact">Contact</section>
        </>,
      )
    }

    const mainNav = () => screen.getByRole('navigation', { name: 'Navigation principale' })
    const link = (name: string) => within(mainNav()).getByRole('link', { name })

    it('ne signale aucun lien en haut de page', () => {
      renderWithSections({ projets: 900, contact: 1800 })
      expect(link('Projets')).not.toHaveAttribute('aria-current')
      expect(link('Contact')).not.toHaveAttribute('aria-current')
    })

    it('signale la dernière section qui a passé le milieu de l’écran', () => {
      renderWithSections({ projets: 100, contact: 900 })
      expect(link('Projets')).toHaveAttribute('aria-current', 'location')
      expect(link('Contact')).not.toHaveAttribute('aria-current')
    })

    it('signale la dernière section quand on est tout en bas de la page', () => {
      Object.defineProperty(Element.prototype, 'scrollHeight', { configurable: true, value: 2000 })
      window.scrollY = 2000 - window.innerHeight
      renderWithSections({ projets: -500, contact: 600 })
      expect(link('Contact')).toHaveAttribute('aria-current', 'location')
      expect(link('Projets')).not.toHaveAttribute('aria-current')
    })

    it('met à jour le lien au défilement, à l’image suivante', () => {
      // Images pilotées à la main : rien ne dépend de l'horloge de jsdom.
      const frames: FrameRequestCallback[] = []
      vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => frames.push(callback))
      const tops = { projets: 900, contact: 1800 }
      renderWithSections(tops)

      tops.projets = 100
      tops.contact = 900
      fireEvent.scroll(window)
      fireEvent.scroll(window)
      expect(frames).toHaveLength(1)
      expect(link('Projets')).not.toHaveAttribute('aria-current')

      act(() => frames.splice(0).forEach((frame) => frame(performance.now())))
      expect(link('Projets')).toHaveAttribute('aria-current', 'location')
    })
  })
})
