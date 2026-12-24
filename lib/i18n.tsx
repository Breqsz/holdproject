'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import pt from '@/messages/pt.json'
import en from '@/messages/en.json'

type Locale = 'pt' | 'en'

const STORAGE_KEY = 'hold:locale'

const messages: Record<Locale, Record<string, string>> = { pt, en }

interface LocaleContextValue {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (key: string) => string
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('pt')

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY)
      // Português é o padrão. Só restauramos uma escolha explícita do visitante.
      if (stored === 'pt' || stored === 'en') setLocaleState(stored)
    } catch {
      /* localStorage unavailable — ignore */
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en'
  }, [locale])

  function setLocale(next: Locale) {
    setLocaleState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* ignore */
    }
  }

  function t(key: string): string {
    return messages[locale][key] ?? messages['pt'][key] ?? key
  }

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LocaleContext.Provider>
  )
}

export function useLocale() {
  const ctx = useContext(LocaleContext)
  if (!ctx) throw new Error('useLocale must be used inside LocaleProvider')
  return ctx
}
