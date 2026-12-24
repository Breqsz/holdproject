import { describe, expect, it, vi } from 'vitest'
import sitemap from '@/app/sitemap'
import robots from '@/app/robots'
import pt from '@/messages/pt.json'
import en from '@/messages/en.json'

vi.mock('@/app/saude/SaudeClient', () => ({ default: () => null }))
vi.mock('@/app/seguros/SegurosClient', () => ({ default: () => null }))
vi.mock('@/app/consorcios/ConsorciosClient', () => ({ default: () => null }))
vi.mock('@/app/investimentos/InvestimentosClient', () => ({ default: () => null }))

import { metadata as saude } from '@/app/saude/page'
import { metadata as seguros } from '@/app/seguros/page'
import { metadata as consorcios } from '@/app/consorcios/page'
import { metadata as investimentos } from '@/app/investimentos/page'

const origin = 'https://www.holdcorretora.com'
const services = [
  {
    path: '/saude/',
    key: 'saudeV2.sobre.body',
    metadata: saude,
    title: 'Planos de Saúde em Uberlândia | HOLD CORRETORA',
    description: 'Consultoria em planos de saúde individuais, familiares, empresariais e odontológicos em Uberlândia. Comparação de operadoras e atendimento especializado.',
  },
  {
    path: '/seguros/',
    key: 'segurosV2.sobre.body',
    metadata: seguros,
    title: 'Corretora de Seguros em Uberlândia | HOLD CORRETORA',
    description: 'Consultoria especializada em seguros para pessoas, famílias, patrimônios e empresas em Uberlândia. Proteção personalizada em todos os segmentos.',
  },
  {
    path: '/consorcios/',
    key: 'consorciosV2.sobre.body',
    metadata: consorcios,
    title: 'Consórcios em Uberlândia | HOLD CORRETORA',
    description: 'Consultoria em consórcios para imóveis, veículos, máquinas e formação de patrimônio em Uberlândia. Estratégias para pessoas, empresas e investidores.',
  },
  {
    path: '/investimentos/',
    key: 'investimentosV2.sobre.body',
    metadata: investimentos,
    title: 'Soluções Financeiras em Uberlândia | HOLD CORRETORA',
    description: 'Consultoria em soluções de crédito para pessoas e empresas em Uberlândia, com atendimento personalizado.',
  },
] as const

describe('SEO', () => {
  it.each(services)('sets exact metadata for $path', ({ path, metadata, title, description, key }) => {
    expect(metadata.title).toEqual({ absolute: title })
    expect(metadata.description).toBe(description)
    expect(metadata.alternates?.canonical).toBe(origin + path)
    expect(metadata.openGraph).toMatchObject({ title, description, url: origin + path, locale: 'pt_BR' })
    expect(pt[key]).toContain('Uberlândia')
    expect(en[key]).toContain('Uberlândia')
  })

  it('includes exactly the five canonical public URLs in the sitemap', () => {
    expect(sitemap()).toEqual(['/', ...services.map(({ path }) => path)].map((path) => ({ url: origin + path })))
  })

  it('allows public crawling and links to the canonical sitemap', () => {
    expect(robots()).toEqual({
      rules: { userAgent: '*', allow: '/' },
      sitemap: origin + '/sitemap.xml',
    })
  })
})
