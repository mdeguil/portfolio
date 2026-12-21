import { render } from '@testing-library/react'
import { NeuralBackground } from './NeuralBackground.tsx'

describe('NeuralBackground', () => {
  it('affiche un canvas décoratif, sans erreur quand le dessin est impossible', () => {
    const { container } = render(<NeuralBackground isBusy={false} />)
    const canvas = container.querySelector('canvas')
    expect(canvas).toHaveAttribute('aria-hidden', 'true')
    expect(canvas).toHaveClass('print:hidden')
  })
})
