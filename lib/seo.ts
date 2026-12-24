import type { Metadata } from 'next'

export const SITE_URL = 'https://www.holdcorretora.com'

const services = {
  '/saude/': {
    title: 'Planos de Saúde em Uberlândia | HOLD CORRETORA',
    description:
      'Consultoria em planos de saúde individuais, familiares, empresariais e odontológicos em Uberlândia. Comparação de operadoras e atendimento especializado.',
  },
  '/seguros/': {
    title: 'Corretora de Seguros em Uberlândia | HOLD CORRETORA',
    description:
      'Consultoria especializada em seguros para pessoas, famílias, patrimônios e empresas em Uberlândia. Proteção personalizada em todos os segmentos.',
  },
  '/consorcios/': {
    title: 'Consórcios em Uberlândia | HOLD CORRETORA',
    description:
      'Consultoria em consórcios para imóveis, veículos, máquinas e formação de patrimônio em Uberlândia. Estratégias para pessoas, empresas e investidores.',
  },
  '/investimentos/': {
    title: 'Soluções Financeiras em Uberlândia | HOLD CORRETORA',
    description:
      'Consultoria em soluções de crédito para pessoas e empresas em Uberlândia, com atendimento personalizado.',
  },
} as const

export const PUBLIC_PAGE_PATHS = ['/', ...Object.keys(services)]

export function serviceMetadata(path: keyof typeof services): Metadata {
  const { title, description } = services[path]
  const url = new URL(path, SITE_URL).href

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Hold Corretora',
      locale: 'pt_BR',
      type: 'website',
    },
  }
}
