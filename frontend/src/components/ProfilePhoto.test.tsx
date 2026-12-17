import { render, screen } from '@testing-library/react'
import { ProfilePhoto } from './ProfilePhoto.tsx'

describe('ProfilePhoto', () => {
  it('affiche les initiales quand il n’y a pas de photo', () => {
    render(<ProfilePhoto name="jeanne  marie Dupont" />)
    expect(screen.getByText('JM')).toBeInTheDocument()
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })

  it('affiche la photo quand elle est fournie', () => {
    render(<ProfilePhoto name="Jeanne Dupont" photo={{ src: '/moi.webp', alt: 'Portrait' }} />)
    expect(screen.getByRole('img', { name: 'Portrait' })).toHaveAttribute('src', '/moi.webp')
  })
})
