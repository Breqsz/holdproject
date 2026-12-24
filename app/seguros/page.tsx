import type { Metadata } from 'next'
import { serviceMetadata } from '@/lib/seo'
import SegurosClient from './SegurosClient'

export const metadata: Metadata = serviceMetadata('/seguros/')

export default function Page() {
  return <SegurosClient />
}
