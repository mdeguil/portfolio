import type { PointerEvent } from 'react'
import { trackSpotlight } from './spotlight.ts'

describe('trackSpotlight', () => {
  it('place le halo sous le pointeur, relativement à l’élément', () => {
    const element = document.createElement('div')
    element.getBoundingClientRect = () => ({ left: 100, top: 40 }) as DOMRect

    trackSpotlight({ currentTarget: element, clientX: 130, clientY: 90 } as unknown as PointerEvent<HTMLElement>)

    expect(element.style.getPropertyValue('--spot-x')).toBe('30px')
    expect(element.style.getPropertyValue('--spot-y')).toBe('50px')
  })
})
