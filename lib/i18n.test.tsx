import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { LocaleProvider, useLocale } from './i18n'

function LanguageControl() {
  const { locale, setLocale } = useLocale()
  return (
    <>
      <span data-testid="locale">{locale}</span>
      <button onClick={() => setLocale('pt')}>PT</button>
      <button onClick={() => setLocale('en')}>EN</button>
    </>
  )
}

function renderLocale() {
  return render(<LocaleProvider><LanguageControl /></LocaleProvider>)
}

describe('LocaleProvider', () => {
  beforeEach(() => {
    window.localStorage.clear()
    document.documentElement.lang = 'pt-BR'
  })

  afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
    window.localStorage.clear()
  })

  it('defaults to Brazilian Portuguese even on an English browser', () => {
    vi.spyOn(window.navigator, 'language', 'get').mockReturnValue('en-US')
    renderLocale()
    expect(screen.getByTestId('locale')).toHaveTextContent('pt')
    expect(document.documentElement.lang).toBe('pt-BR')
  })

  it('switches and persists language only on explicit selection', () => {
    renderLocale()
    fireEvent.click(screen.getByRole('button', { name: 'EN' }))
    expect(screen.getByTestId('locale')).toHaveTextContent('en')
    expect(document.documentElement.lang).toBe('en')
    expect(window.localStorage.getItem('hold:locale')).toBe('en')
    fireEvent.click(screen.getByRole('button', { name: 'PT' }))
    expect(document.documentElement.lang).toBe('pt-BR')
    expect(window.localStorage.getItem('hold:locale')).toBe('pt')
  })

  it('restores the explicit preference and applies the matching document language', () => {
    window.localStorage.setItem('hold:locale', 'en')
    renderLocale()
    expect(screen.getByTestId('locale')).toHaveTextContent('en')
    expect(document.documentElement.lang).toBe('en')
  })

  it('applies document language even if storage is unavailable', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('Unavailable') })
    renderLocale()
    fireEvent.click(screen.getByRole('button', { name: 'EN' }))
    expect(document.documentElement.lang).toBe('en')
  })
})
