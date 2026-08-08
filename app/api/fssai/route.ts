import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({
    status: 'demo',
    provider: 'FSSAI-compatible sandbox contract',
    source: 'local fixture',
    message: 'Official FSSAI or government connectivity is not connected.',
    schemaVersion: 'fssai-trade-v1',
    records: [{ id: 'FSSAI-DEMO-001', product: 'Blue Bahia Quartzite', origin: 'India', verification: 'human-review-required' }],
    provenance: { recordId: 'BBM-022', verified: false, lastUpdated: '2026-08-08' },
  }, { headers: { 'Cache-Control': 'public, max-age=60' } })
}
