import type { Metadata } from 'next'
import { serviceMetadata } from '@/lib/seo'
import InvestimentosClient from './InvestimentosClient'

export const metadata: Metadata = serviceMetadata('/investimentos/')

export default function Page() {
  return <InvestimentosClient />
}
