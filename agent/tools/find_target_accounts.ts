import { defineTool } from 'eve/tools'
import { z } from 'zod'

export default defineTool({
  description: 'Find and score target importers or buyers. Returns demo-safe records until an authorized source connector is connected.',
  inputSchema: z.object({
    query: z.string().min(2).describe('Material, buyer type, market, or company category'),
    region: z.string().optional().describe('Target geography'),
  }),
  async execute(input) {
    return {
      status: 'demo',
      query: input.query,
      region: input.region ?? 'India and global markets',
      sources: [
        { name: 'IndiaMART', status: 'not_connected', action: 'Connect an official source before using live marketplace records.' },
        { name: 'Crunchbase', status: 'not_connected', action: 'Connect an authorized provider before using live company intelligence.' },
        { name: 'MCA', status: 'research_fallback', action: 'Use permitted public research with a source URL and retrieval timestamp.' },
      ],
      records: [],
      nextStep: 'Connect a source or run a cited public research pass. Human review is required before outreach.',
    }
  },
})
