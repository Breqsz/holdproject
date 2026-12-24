import type { Metadata } from 'next'
import { serviceMetadata } from '@/lib/seo'
import ConsorciosClient from './ConsorciosClient'

export const metadata: Metadata = serviceMetadata('/consorcios/')

export default function Page() {
  return <ConsorciosClient />
}
