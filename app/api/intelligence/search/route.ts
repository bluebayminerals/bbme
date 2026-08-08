import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const url = new URL(request.url)
  const query = url.searchParams.get('q')?.trim() || 'importer'
  return NextResponse.json({
    status: 'demo',
    query,
    retrievedAt: new Date().toISOString(),
    sources: [
      { name: 'IndiaMART', mode: 'api', status: 'not_connected' },
      { name: 'Crunchbase', mode: 'api', status: 'not_connected' },
      { name: 'MCA', mode: 'public research', status: 'requires citation and review', url: 'https://www.mca.gov.in/' },
    ],
    records: [],
    message: 'No live records returned. Connect an authorized provider or run a permitted, cited research pass before presenting data to users.',
  })
}
