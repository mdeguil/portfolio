import { render, screen } from '@testing-library/react'
import type { Method } from '../data/portfolio.ts'
import { MethodSection } from './MethodSection.tsx'

const method: Method = {
  description: 'Ma façon de faire.',
  link: { label: 'Voir le projet', href: '#projet-a' },
  caseTitle: 'Un cas réel',
  steps: [
    { stage: 'Tests', outcome: 'ok', text: 'Au vert.' },
    { stage: 'Relecture', outcome: 'alert', text: 'Faille trouvée.' },
    { stage: 'Tests', outcome: 'ok', text: 'Au vert à nouveau.' },
  ],
}

describe('MethodSection', () => {
  it('raconte le cas dans l’ordre et renvoie au projet', () => {
    render(<MethodSection method={method} />)
    expect(screen.getAllByRole('listitem').map((item) => item.textContent)).toEqual([
      'TestsAu vert.',
      'RelectureFaille trouvée.',
      'TestsAu vert à nouveau.',
    ])
    expect(screen.getByRole('link', { name: 'Voir le projet' })).toHaveAttribute('href', '#projet-a')
  })
})
