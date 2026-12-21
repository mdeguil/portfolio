import { render } from '@testing-library/react'
import { StackTicker } from './StackTicker.tsx'

describe('StackTicker', () => {
  it('double la liste pour boucler, en décor masqué aux lecteurs d’écran', () => {
    const { container } = render(<StackTicker skills={['Java', 'React']} />)
    const band = container.firstElementChild
    expect(band).toHaveAttribute('aria-hidden', 'true')
    expect(band?.querySelectorAll('li')).toHaveLength(4)
    expect(band).toHaveTextContent('stack◆Java◆React◆Java◆React')
  })
})
