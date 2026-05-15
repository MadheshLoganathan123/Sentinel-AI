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
  const [repeatPassword, setRepeatPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    const supabase = createClient()
    setIsLoading(true)
    setError(null)

    if (password !== repeatPassword) {
      setError('Passwords do not match')
      setIsLoading(false)
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      setIsLoading(false)
      return
    }

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      })
      
      if (error) throw error
      
      // Check if email confirmation is required
      if (data?.user && !data?.session) {
        setError('Please check your email to confirm your account before logging in.')
        setIsLoading(false)
        return
      }
      
      // If we have a session, redirect to dashboard
      if (data?.session) {
        router.push('/dashboard')
      }
    } catch (error: unknown) {
      console.error('Sign up error:', error)
      setError(error instanceof Error ? error.message : 'An error occurred during sign up')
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

          {/* Sign up form */}
          <div className="rounded-lg border border-slate-800/50 bg-slate-900/50 p-8">
            <div className="mb-6 flex flex-col gap-2">
              <h2 className="text-2xl font-semibold text-white">Create Account</h2>
              <p className="text-sm text-slate-400">
                Sign up for your moderation dashboard
              </p>
            </div>

            <form onSubmit={handleSignUp}>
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
                  <Label htmlFor="password" className="text-sm text-slate-300">
                    Password
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="border-slate-700/50 bg-slate-800/50 text-white placeholder-slate-500 focus-visible:border-cyan-500 focus-visible:ring-cyan-500/20"
                  />
                  <p className="text-xs text-slate-500">Must be at least 8 characters</p>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="repeat-password" className="text-sm text-slate-300">
                    Confirm Password
                  </Label>
                  <Input
                    id="repeat-password"
                    type="password"
                    required
                    value={repeatPassword}
                    onChange={(e) => setRepeatPassword(e.target.value)}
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
                  {isLoading ? 'Creating account...' : 'Sign up'}
                </Button>
              </div>
            </form>

            <div className="mt-6 border-t border-slate-800/50 pt-6 text-center text-sm text-slate-400">
              Already have an account?{' '}
              <Link
                href="/auth/login"
                className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors"
              >
                Login
              </Link>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center text-xs text-slate-500">
            <p>By signing up, you agree to our Terms of Service</p>
          </div>
        </div>
      </div>
    </div>
  )
}
