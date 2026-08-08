import { betterAuth } from 'better-auth'
import { Pool } from 'pg'

const baseUrl = process.env.BETTER_AUTH_URL || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : process.env.V0_RUNTIME_URL || 'http://localhost:3000')

export const auth = betterAuth({
  database: new Pool({ connectionString: process.env.DATABASE_URL }),
  baseURL: baseUrl,
  secret: process.env.BETTER_AUTH_SECRET,
  trustedOrigins: [baseUrl, process.env.V0_RUNTIME_URL, process.env.BETTER_AUTH_URL].filter(Boolean) as string[],
  emailAndPassword: { enabled: true },
  advanced: {
    defaultCookieAttributes: process.env.NODE_ENV === 'development' ? { sameSite: 'none', secure: true } : undefined,
  },
})
