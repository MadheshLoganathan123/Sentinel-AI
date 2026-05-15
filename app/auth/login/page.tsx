'use client'

import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Shield } from 'lucide-react'

export default function Page() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    const supabase = createClient()
    setIsLoading(true)
    setError(null)

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })
      
      if (error) throw error
      
      if (data?.session) {
        router.push('/dashboard')
        router.refresh()
      }
    } catch (error: unknown) {
      console.error('Login error:', error)
      const errorMessage = error instanceof Error ? error.message : 'An error occurred'
      
      // Provide more helpful error messages
      if (errorMessage.includes('Invalid login credentials')) {
        setError('Invalid email or password. Please try again.')
      } else if (errorMessage.includes('Email not confirmed')) {
        setError('Please confirm your email address before logging in.')
      } else {
        setError(errorMessage)
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#0f1419] p-6 md:p-10">
      <div className="w-full max-w-sm">
        <div className="flex flex-col gap-8">
          {/* Logo and branding */}
          <div className="flex items-center justify-center gap-3">
            <div className="rounded-md bg-cyan-500 p-1.5">
              <Shield className="h-5 w-5 text-slate-950" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-base font-semibold text-white">Sentinel</h1>
              <p className="text-[10px] text-slate-500 uppercase tracking-wide">AI Mod Assistant</p>
            </div>
          </div>

          {/* Login form */}
          <div className="rounded-lg border border-slate-800/50 bg-slate-900/50 p-8">
            <div className="mb-6 flex flex-col gap-2">
              <h2 className="text-2xl font-semibold text-white">Login</h2>
              <p className="text-sm text-slate-400">
                Access your moderation dashboard
              </p>
            </div>

            <form onSubmit={handleLogin}>
              <div className="flex flex-col gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="email" className="text-sm text-slate-300">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="border-slate-700/50 bg-slate-800/50 text-white placeholder-slate-500 focus-visible:border-cyan-500 focus-visible:ring-cyan-500/20"
                  />
                </div>
                <div className="grid gap-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password" className="text-sm text-slate-300">
                      Password
                    </Label>
                    <Link
                      href="/auth/forgot-password"
                      className="text-xs text-slate-400 hover:text-cyan-400 transition-colors"
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <Input
                    id="password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="border-slate-700/50 bg-slate-800/50 text-white placeholder-slate-500 focus-visible:border-cyan-500 focus-visible:ring-cyan-500/20"
                  />
                </div>
                {error && (
                  <div className="rounded-md bg-red-900/20 border border-red-800/50 p-3">
                    <p className="text-sm text-red-400">{error}</p>
                  </div>
                )}
                <Button
                  type="submit"
                  className="w-full bg-cyan-500 text-slate-950 hover:bg-cyan-600 font-medium"
                  disabled={isLoading}
                >
                  {isLoading ? 'Logging in...' : 'Login'}
                </Button>
              </div>
            </form>

            <div className="mt-6 border-t border-slate-800/50 pt-6 text-center text-sm text-slate-400">
              Don&apos;t have an account?{' '}
              <Link
                href="/auth/sign-up"
                className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors"
              >
                Sign up
              </Link>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center text-xs text-slate-500">
            <p>Secure authentication powered by Supabase</p>
          </div>
        </div>
      </div>
    </div>
  )
}
