import type { Metadata } from 'next'
import { Outfit, Satisfy } from 'next/font/google'
import './globals.css'
import { LocaleProvider } from '@/lib/i18n'
import { SITE_URL } from '@/lib/seo'
import { AudienceProvider } from '@/lib/audience'
import { Toaster } from 'sonner'
import CardNav from '@/components/layout/CardNav'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/layout/WhatsAppButton'
import ScrollUI from '@/components/layout/ScrollUI'

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
})

// Script de pincel — usada na frase de impacto da barra de benefícios (consórcios)
const satisfy = Satisfy({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-script',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'HOLD CORRETORA | Planos de Saúde, Seguros, Consórcios e Soluções Financeiras',
    template: '%s · Hold Corretora',
  },
  description:
    'Consultoria especializada em proteção e planejamento patrimonial. Mais de 19 anos de atuação e acesso a mais de 60 parceiros. Atendimento em Uberlândia e on-line em todo o Brasil.',
  keywords: ['consórcio', 'consultoria', 'seguros', 'saúde', 'investimentos', 'Uberlândia', 'Hold Corretora'],
  openGraph: {
    title: 'Hold Corretora',
    description: 'Estratégia, planejamento e acompanhamento: consórcios, seguros, saúde e investimentos.',
    url: `${SITE_URL}/`,
    siteName: 'Hold Corretora',
    locale: 'pt_BR',
    type: 'website',
  },
  verification: { google: '_uiTOhsgaIFHCgpQ4BfLYKPMbaUK_HoVRoC5uMq2_9U' },
  alternates: { canonical: `${SITE_URL}/` },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${outfit.variable} ${satisfy.variable}`}>
      <body>
        <LocaleProvider>
          <AudienceProvider>
            <CardNav />
            <main>{children}</main>
            <Footer />
            <ScrollUI />
            <WhatsAppButton />
            <Toaster
              position="bottom-center"
              toastOptions={{
                style: { background: '#142f54', color: '#e0e8f0', border: '1px solid #1e4a7a' },
              }}
            />
          </AudienceProvider>
        </LocaleProvider>
      </body>
    </html>
  )
}
