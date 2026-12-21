import { fireEvent, render, screen } from '@testing-library/react'
import { trackPointer } from './trackPointer.ts'

describe('trackPointer', () => {
  it('pose la position de la souris, relative à l’élément, dans les variables CSS', () => {
    render(<div data-testid="zone" onPointerMove={trackPointer} />)
    const zone = screen.getByTestId('zone')
    zone.getBoundingClientRect = () => DOMRect.fromRect({ x: 100, y: 50, width: 300, height: 200 })

    fireEvent.pointerMove(zone, { pointerType: 'mouse', clientX: 130, clientY: 90 })

    expect(zone.style.getPropertyValue('--pointer-x')).toBe('30px')
    expect(zone.style.getPropertyValue('--pointer-y')).toBe('40px')
    expect(zone.style.getPropertyValue('--pointer-px')).toBe('0.1')
    expect(zone.style.getPropertyValue('--pointer-py')).toBe('0.2')
  })

  it('ignore le toucher, qui n’a pas de survol', () => {
    render(<div data-testid="zone" onPointerMove={trackPointer} />)
    const zone = screen.getByTestId('zone')

    fireEvent.pointerMove(zone, { pointerType: 'touch', clientX: 130, clientY: 90 })

    expect(zone.style.getPropertyValue('--pointer-x')).toBe('')
  })
})
