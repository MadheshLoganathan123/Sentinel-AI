'use client'

import { Search, Bell, User } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

interface HeaderProps {
  searchPlaceholder?: string
  statusBadge?: {
    label: string
    variant?: 'default' | 'success' | 'warning'
  }
  showAutomationToggle?: boolean
}

export function Header({ 
  searchPlaceholder = "Search...",
  statusBadge,
  showAutomationToggle = false
}: HeaderProps) {
  return (
    <header className="border-b border-slate-800/50 bg-[#0f1419] px-6 py-3.5">
      <div className="flex items-center justify-between gap-4">
        {/* Search bar */}
        <div className="flex flex-1 max-w-md items-center gap-2 rounded-md border border-slate-700/50 bg-slate-900/50 px-3 py-2">
          <Search className="h-4 w-4 text-slate-500" />
          <Input
            type="text"
            placeholder={searchPlaceholder}
            className="border-0 bg-transparent text-sm text-slate-200 placeholder-slate-500 focus-visible:ring-0 focus-visible:ring-offset-0 p-0 h-auto"
          />
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-3">
          {statusBadge && (
            <div className="flex items-center gap-2">
              <div className={`h-2 w-2 rounded-full ${
                statusBadge.variant === 'success' ? 'bg-green-500' :
                statusBadge.variant === 'warning' ? 'bg-yellow-500' :
                'bg-cyan-500'
              } animate-pulse`} />
              <span className="text-xs text-slate-400 uppercase tracking-wide">{statusBadge.label}</span>
            </div>
          )}
          
          {showAutomationToggle && (
            <button className="flex items-center gap-2 rounded-md bg-slate-800/50 px-3 py-1.5 text-xs text-slate-300 hover:bg-slate-800 transition-colors">
              <span className="uppercase tracking-wide">Automation Toggle</span>
            </button>
          )}

          <button className="rounded-md p-2 hover:bg-slate-800/50 text-slate-400 hover:text-slate-200 transition-colors">
            <Bell className="h-4 w-4" />
          </button>
          <button className="rounded-md p-2 hover:bg-slate-800/50 text-slate-400 hover:text-slate-200 transition-colors">
            <User className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  )
}
