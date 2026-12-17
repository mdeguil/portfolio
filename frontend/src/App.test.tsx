import { render, screen } from '@testing-library/react'
import { App } from './App.tsx'

describe('App', () => {
  it('affiche le titre principal', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: 'Portfolio' })).toBeInTheDocument()
  })
})
