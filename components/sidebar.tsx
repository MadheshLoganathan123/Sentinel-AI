'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Shield, LayoutGrid, AlertTriangle, Settings, BarChart3, LogOut, FileText, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/auth/login')
  }

  const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutGrid },
    { href: '/risk-queue', label: 'Risk Queue', icon: Shield },
    { href: '/rules', label: 'Rules', icon: Zap },
    { href: '/analytics', label: 'Analytics', icon: BarChart3 },
    { href: '/settings', label: 'Settings', icon: Settings },
  ]

  return (
    <div className="flex h-screen w-52 flex-col bg-[#0a0f1a] border-r border-slate-800/50">
      {/* Logo */}
      <div className="flex items-center gap-3 p-6 border-b border-slate-800/50">
        <div className="rounded-md bg-cyan-500 p-1.5">
          <Shield className="h-5 w-5 text-slate-950" />
        </div>
        <div className="flex flex-col">
          <h1 className="text-base font-semibold text-white">Sentinel</h1>
          <p className="text-[10px] text-slate-500 uppercase tracking-wide">AI Mod Assistant</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-4">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
          return (
            <Link key={item.href} href={item.href}>
              <div
                className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors ${
                  isActive
                    ? 'bg-slate-800/60 text-white border-l-2 border-cyan-500'
                    : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-300'
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </div>
            </Link>
          )
        })}
      </nav>

      {/* Emergency Lockdown Button */}
      <div className="px-3 py-4">
        <Button
          variant="outline"
          className="w-full justify-start gap-2 bg-red-950/30 border-red-900/50 text-red-400 hover:bg-red-950/50 hover:text-red-300 hover:border-red-800"
        >
          <AlertTriangle className="h-4 w-4" />
          Emergency Lockdown
        </Button>
      </div>

      {/* Footer */}
      <div className="border-t border-slate-800/50 p-4 space-y-2">
        <Link href="#" className="flex items-center gap-2 text-xs text-slate-400 hover:text-slate-300 transition-colors">
          <FileText className="h-3.5 w-3.5" />
          Docs
        </Link>
        <button 
          onClick={handleLogout}
          className="flex items-center gap-2 text-xs text-slate-400 hover:text-slate-300 transition-colors"
        >
          <LogOut className="h-3.5 w-3.5" />
          Logout
        </button>
      </div>
    </div>
  )
}
