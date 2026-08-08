'use client'

import { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'
import { authClient } from '@/lib/auth-client'

export default function SignInPage() {
  const router = useRouter()
  const [error, setError] = useState('')
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const result = await authClient.signIn.email({ email: String(data.get('email')), password: String(data.get('password')) })
    if (result.error) return setError(result.error.message || 'Unable to sign in')
    router.push('/')
    router.refresh()
  }
  return <main className="auth-page"><div className="auth-card"><span className="eyebrow">BBME / ACCOUNT</span><h1>Welcome back.</h1><p>Sign in to manage orders, missions, distributors, and your Saltico launch workspace.</p><form onSubmit={submit}><label>Email<input name="email" type="email" required /></label><label>Password<input name="password" type="password" minLength={8} required /></label>{error && <p className="form-error">{error}</p>}<button className="primary" type="submit">Sign in</button></form><a href="/">Back to BBME</a></div></main>
}
