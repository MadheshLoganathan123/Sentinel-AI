'use client'

import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useState } from 'react'
import { Shield } from 'lucide-react'

export default function TestPage() {
  const [status, setStatus] = useState<string>('Not tested')
  const [users, setUsers] = useState<any[]>([])

  const testConnection = async () => {
    try {
      const supabase = createClient()
      setStatus('Testing connection...')
      
      // Test if we can connect
      const { data, error } = await supabase.auth.getSession()
      
      if (error) {
        setStatus(`❌ Error: ${error.message}`)
      } else {
        setStatus('✅ Connection successful!')
      }
    } catch (error) {
      setStatus(`❌ Error: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  const createTestUser = async () => {
    try {
      const supabase = createClient()
      setStatus('Creating test user...')
      
      const testEmail = `test${Date.now()}@example.com`
      const testPassword = 'test123456'
      
      const { data, error } = await supabase.auth.signUp({
        email: testEmail,
        password: testPassword,
      })
      
      if (error) {
        setStatus(`❌ Sign up error: ${error.message}`)
      } else if (data.user && !data.session) {
        setStatus(`⚠️ User created but email confirmation required. Check email: ${testEmail}`)
      } else if (data.session) {
        setStatus(`✅ User created and logged in! Email: ${testEmail}, Password: ${testPassword}`)
      }
    } catch (error) {
      setStatus(`❌ Error: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#0f1419] p-6">
      <div className="w-full max-w-2xl">
        <div className="flex flex-col gap-6">
          {/* Logo */}
          <div className="flex items-center justify-center gap-3">
            <div className="rounded-md bg-cyan-500 p-1.5">
              <Shield className="h-5 w-5 text-slate-950" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-base font-semibold text-white">Sentinel</h1>
              <p className="text-[10px] text-slate-500 uppercase tracking-wide">Connection Test</p>
            </div>
          </div>

          {/* Test Card */}
          <Card className="bg-slate-900/50 border-slate-800/50 p-8">
            <h2 className="text-2xl font-semibold text-white mb-6">Supabase Connection Test</h2>
            
            <div className="space-y-4">
              <div className="p-4 bg-slate-800/30 rounded-lg">
                <p className="text-sm text-slate-400 mb-2">Status:</p>
                <p className="text-white font-mono text-sm">{status}</p>
              </div>

              <div className="flex gap-3">
                <Button 
                  onClick={testConnection}
                  className="bg-cyan-500 hover:bg-cyan-600 text-slate-950"
                >
                  Test Connection
                </Button>
                
                <Button 
                  onClick={createTestUser}
                  className="bg-green-600 hover:bg-green-700 text-white"
                >
                  Create Test User
                </Button>
              </div>

              <div className="mt-6 p-4 bg-blue-900/20 border border-blue-800/50 rounded-lg">
                <p className="text-sm text-blue-300">
                  <strong>Instructions:</strong>
                </p>
                <ol className="text-sm text-blue-200 mt-2 space-y-1 list-decimal list-inside">
                  <li>Click "Test Connection" to verify Supabase is configured</li>
                  <li>Click "Create Test User" to create a test account</li>
                  <li>Use the generated credentials to log in</li>
                  <li>If email confirmation is required, disable it in Supabase Dashboard</li>
                </ol>
              </div>

              <div className="mt-4 p-4 bg-yellow-900/20 border border-yellow-800/50 rounded-lg">
                <p className="text-sm text-yellow-300">
                  <strong>To disable email confirmation:</strong>
                </p>
                <ol className="text-sm text-yellow-200 mt-2 space-y-1 list-decimal list-inside">
                  <li>Go to Supabase Dashboard → Authentication → Settings</li>
                  <li>Find "Confirm email" under Email Auth</li>
                  <li>Toggle it OFF</li>
                  <li>Save changes</li>
                </ol>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
