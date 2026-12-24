import { describe, it, expect, vi } from 'vitest'

// next/font/* must be mocked because Vitest can't run the font loader.
vi.mock('next/font/google', () => ({
  Outfit: () => ({ variable: 'mock-outfit-var' }),
  Satisfy: () => ({ variable: 'mock-script-var' }),
}))

import RootLayout, { metadata } from '@/app/layout'

describe('RootLayout', () => {
  it('exports SEO metadata with title template and canonical url', () => {
    expect(metadata.title).toEqual({
      default: 'HOLD CORRETORA | Planos de Saúde, Seguros, Consórcios e Soluções Financeiras',
      template: '%s · Hold Corretora',
    })
    expect(metadata.metadataBase?.origin).toBe('https://www.holdcorretora.com')
    expect(metadata.alternates?.canonical).toBe('https://www.holdcorretora.com/')
    expect(metadata.description).toBe('Consultoria especializada em proteção e planejamento patrimonial. Mais de 19 anos de atuação e acesso a mais de 60 parceiros. Atendimento em Uberlândia e on-line em todo o Brasil.')
    expect(metadata.verification?.google).toBeTruthy()
  })

  it('exposes openGraph metadata', () => {
    expect(metadata.openGraph?.siteName).toBe('Hold Corretora')
    expect(metadata.openGraph?.locale).toBe('pt_BR')
    expect(metadata.openGraph && 'url' in metadata.openGraph ? metadata.openGraph.url : undefined).toBe('https://www.holdcorretora.com/')
  })

  it('is a function component (renders the html shell)', () => {
    expect(typeof RootLayout).toBe('function')
  })
})
