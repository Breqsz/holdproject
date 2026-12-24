import type { Metadata } from 'next'
import { serviceMetadata } from '@/lib/seo'
import SaudeClient from './SaudeClient'

export const metadata: Metadata = serviceMetadata('/saude/')

export default function Page() {
  return <SaudeClient />
}
