import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PlatformApp } from '@/components/platform-app'
import { IntelligenceWorkspace } from '@/components/intelligence-workspace'

const pages = ['marketplace', 'trade-desk', 'connectors', 'import-export', 'prompt-lab', 'map', 'assistant', 'careers', 'journal', 'intelligence']
export function generateStaticParams() { return pages.map((slug) => ({ slug: [slug] })) }
export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> { const { slug } = await params; const name = slug.join(' / '); return { title: `${name} — Blue Bay Minerals`, description: `Explore ${name} in the Blue Bay Minerals India-to-world trade platform.` } }
export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) { const { slug } = await params; if (slug.length !== 1 || !pages.includes(slug[0])) notFound(); return slug[0] === 'intelligence' ? <IntelligenceWorkspace /> : <PlatformApp page={slug[0]} /> }
