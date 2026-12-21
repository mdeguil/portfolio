import { render, screen } from '@testing-library/react'
import { LetterReveal } from './LetterReveal.tsx'

describe('LetterReveal', () => {
  it('garde le texte entier pour les lecteurs d’écran', () => {
    render(<h1><LetterReveal text="Jeanne Dupont" isActive={false} /></h1>)
    expect(screen.getByRole('heading', { name: 'Jeanne Dupont' })).toBeInTheDocument()
  })

  it('masque les lettres puis les anime quand le texte devient actif', () => {
    const { container, rerender } = render(<LetterReveal text="Jo Do" isActive={false} />)
    const letters = () => container.querySelectorAll('[aria-hidden="true"] .inline-block .inline-block')
    expect(letters()).toHaveLength(4)
    expect(letters()[0]).toHaveClass('motion-safe:opacity-0')

    rerender(<LetterReveal text="Jo Do" isActive />)
    expect(letters()[0]).toHaveClass('motion-safe:animate-letter-in')
    // Le décalage continue d'un mot à l'autre : « D » est la 3e lettre.
    expect((letters()[2] as HTMLElement).style.getPropertyValue('--i')).toBe('2')
  })
})
