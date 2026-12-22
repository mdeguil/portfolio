import { act, fireEvent, render, screen } from '@testing-library/react'
import { CopyButton } from './CopyButton.tsx'

describe('CopyButton', () => {
  const writeText = vi.fn<(text: string) => Promise<void>>()

  beforeEach(() => {
    vi.useFakeTimers()
    writeText.mockReset().mockResolvedValue()
    vi.stubGlobal('navigator', { clipboard: { writeText } })
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.useRealTimers()
  })

  async function clickCopy() {
    render(<CopyButton value="moi@exemple.fr" />)
    await act(async () => fireEvent.click(screen.getByRole('button', { name: "Copier l'adresse" })))
  }

  it('copie la valeur, le confirme, puis reprend son libellé', async () => {
    await clickCopy()
    expect(writeText).toHaveBeenCalledExactlyOnceWith('moi@exemple.fr')
    expect(screen.getByRole('button', { name: 'Adresse copiée' })).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Adresse copiée')

    act(() => vi.advanceTimersByTime(2000))
    expect(screen.getByRole('button', { name: "Copier l'adresse" })).toBeInTheDocument()
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
  })

  it("invite à sélectionner l'adresse quand la copie échoue", async () => {
    writeText.mockRejectedValue(new Error('refusé'))
    await clickCopy()
    act(() => vi.advanceTimersByTime(4000))
    expect(screen.getByRole('button', { name: /Copie impossible/ })).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Copie impossible')

    act(() => vi.advanceTimersByTime(1000))
    expect(screen.getByRole('button', { name: "Copier l'adresse" })).toBeInTheDocument()
  })
})
