import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { drawPixelSprite } from '../utils/pixelate.ts'
import { ProfilePhoto } from './ProfilePhoto.tsx'

vi.mock('../utils/pixelate.ts', () => ({ drawPixelSprite: vi.fn(() => false) }))

const photo = { src: '/moi.webp', alt: 'Portrait' }

describe('ProfilePhoto', () => {
  afterEach(() => {
    vi.mocked(drawPixelSprite).mockReturnValue(false)
  })

  it('affiche les initiales quand il n’y a pas de photo', () => {
    render(<ProfilePhoto name="jeanne  marie Dupont" />)
    expect(screen.getByText('JM')).toBeInTheDocument()
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })

  it('affiche la photo quand elle est fournie', () => {
    render(<ProfilePhoto name="Jeanne Dupont" photo={photo} />)
    expect(screen.getByRole('img', { name: 'Portrait' })).toHaveAttribute('src', '/moi.webp')
  })

  it('garde l’illustration seule, sans sélecteur, quand le sprite ne peut pas être dessiné', () => {
    render(<ProfilePhoto name="Jeanne Dupont" photo={photo} />)
    fireEvent.load(screen.getByRole('img', { name: 'Portrait' }))
    expect(screen.queryByRole('group', { name: 'Style du portrait' })).not.toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Portrait' })).toHaveClass('opacity-100')
  })

  it('montre le sprite une fois dessiné, et permet de revenir à l’illustration', async () => {
    vi.mocked(drawPixelSprite).mockReturnValue(true)
    const user = userEvent.setup()
    render(<ProfilePhoto name="Jeanne Dupont" photo={photo} />)
    const image = screen.getByRole('img', { name: 'Portrait' })
    fireEvent.load(image)

    const pixel = screen.getByRole('button', { name: 'Pixel' })
    const illustration = screen.getByRole('button', { name: 'Illustration' })
    expect(pixel).toHaveAttribute('aria-pressed', 'true')
    expect(image).toHaveClass('opacity-0')

    await user.click(illustration)
    expect(illustration).toHaveAttribute('aria-pressed', 'true')
    expect(pixel).toHaveAttribute('aria-pressed', 'false')
    expect(image).toHaveClass('opacity-100')
  })
})
