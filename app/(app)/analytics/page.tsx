'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Download, Zap, Lightbulb, MessageSquare, Image as ImageIcon, Bot } from 'lucide-react'

export default function AnalyticsPage() {
  const moderationTypes = [
    { name: 'Comment Filtering', volume: '842,108', autoResolved: '98.1%', accuracy: '99.8%', status: 'Optimized', statusColor: 'bg-cyan-500' },
    { name: 'NSFW Media Scan', volume: '120,458', autoResolved: '89.4%', accuracy: '97.2%', status: 'Optimized', statusColor: 'bg-cyan-500' },
    { name: 'Spam & Bot Detection', volume: '322,352', autoResolved: '96.5%', accuracy: '94.1%', status: 'Training', statusColor: 'bg-yellow-500' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white mb-1">System Analytics</h1>
          <p className="text-sm text-slate-400">Real-time performance metrics and automation oversight.</p>
        </div>
        <Button className="bg-cyan-500 hover:bg-cyan-600 text-slate-950">
          <Download className="h-4 w-4 mr-2" />
          Export Report
        </Button>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-slate-900/50 border-slate-800/50 p-6">
          <p className="text-xs text-slate-400 uppercase tracking-wide mb-2">Total Content Analyzed</p>
          <p className="text-3xl font-semibold text-white mb-1">1,284,902</p>
          <p className="text-sm text-cyan-400">+12.4% vs last week</p>
        </Card>

        <Card className="bg-slate-900/50 border-slate-800/50 p-6">
          <p className="text-xs text-slate-400 uppercase tracking-wide mb-2">Automation Rate</p>
          <div className="flex items-baseline gap-3 mb-2">
            <p className="text-3xl font-semibold text-white">94.2%</p>
            <div className="flex-1">
              <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-cyan-500" style={{ width: '94.2%' }} />
              </div>
            </div>
          </div>
        </Card>

        <Card className="bg-slate-900/50 border-slate-800/50 p-6">
          <p className="text-xs text-slate-400 uppercase tracking-wide mb-2">Time Saved Estimate</p>
          <p className="text-3xl font-semibold text-white mb-1">412 Hours</p>
          <p className="text-sm text-yellow-400">
            <span className="inline-flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-yellow-400" />
              5.2 mins avg per item
            </span>
          </p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Moderation Trend */}
        <Card className="lg:col-span-2 bg-slate-900/50 border-slate-800/50 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-sm font-semibold text-white uppercase tracking-wide">Weekly Moderation Trend</h2>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-cyan-500" />
                <span className="text-slate-400">Automated</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-slate-600" />
                <span className="text-slate-400">Manual Review</span>
              </div>
            </div>
          </div>

          {/* Chart Placeholder */}
          <div className="h-64 bg-slate-800/30 rounded-lg flex items-end justify-around p-4 gap-2">
            {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map((day, index) => (
              <div key={day} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full flex flex-col gap-1">
                  <div 
                    className="w-full bg-cyan-500/80 rounded-t" 
                    style={{ height: `${120 + Math.random() * 80}px` }}
                  />
                  <div 
                    className="w-full bg-slate-600 rounded-b" 
                    style={{ height: `${20 + Math.random() * 30}px` }}
                  />
                </div>
                <span className="text-xs text-slate-500">{day}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Risk Distribution */}
        <Card className="bg-slate-900/50 border-slate-800/50 p-6">
          <h2 className="text-sm font-semibold text-white uppercase tracking-wide mb-6">Risk Distribution</h2>

          <div className="flex items-center justify-center mb-6">
            <div className="relative w-40 h-40">
              <svg className="transform -rotate-90" viewBox="0 0 160 160">
                <circle cx="80" cy="80" r="70" fill="none" stroke="#1e293b" strokeWidth="20" />
                <circle 
                  cx="80" cy="80" r="70" 
                  fill="none" 
                  stroke="#3b82f6" 
                  strokeWidth="20"
                  strokeDasharray="439.823"
                  strokeDashoffset="109.956"
                  strokeLinecap="round"
                />
                <circle 
                  cx="80" cy="80" r="70" 
                  fill="none" 
                  stroke="#f59e0b" 
                  strokeWidth="20"
                  strokeDasharray="439.823"
                  strokeDashoffset="373.849"
                  strokeLinecap="round"
                />
                <circle 
                  cx="80" cy="80" r="70" 
                  fill="none" 
                  stroke="#ef4444" 
                  strokeWidth="20"
                  strokeDasharray="439.823"
                  strokeDashoffset="395.841"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-semibold text-white">25%</span>
                <span className="text-xs text-slate-400">FLAGGED</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-sm bg-blue-500" />
                <span className="text-sm text-slate-300">Safe / Normal</span>
              </div>
              <span className="text-sm font-medium text-white">75%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-sm bg-yellow-500" />
                <span className="text-sm text-slate-300">Suspicious</span>
              </div>
              <span className="text-sm font-medium text-white">15%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-sm bg-red-500" />
                <span className="text-sm text-slate-300">Toxic / Illegal</span>
              </div>
              <span className="text-sm font-medium text-white">10%</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Automation Efficiency by Module */}
      <Card className="bg-slate-900/50 border-slate-800/50 p-6">
        <h2 className="text-sm font-semibold text-white uppercase tracking-wide mb-6">Automation Efficiency by Module</h2>

        <div className="space-y-4">
          {/* Table Header */}
          <div className="grid grid-cols-[200px_120px_120px_120px_120px] gap-4 text-xs text-slate-500 uppercase tracking-wide pb-3 border-b border-slate-800">
            <div>Moderation Type</div>
            <div>Volume</div>
            <div>Auto-Resolved</div>
            <div>Accuracy</div>
            <div>Status</div>
          </div>

          {/* Table Rows */}
          {moderationTypes.map((type, index) => (
            <div key={index} className="grid grid-cols-[200px_120px_120px_120px_120px] gap-4 items-center py-4 border-l-2 border-transparent hover:border-cyan-500 hover:bg-slate-800/30 transition-all pl-3 -ml-3">
              <div className="flex items-center gap-3">
                {type.name.includes('Comment') && <MessageSquare className="h-4 w-4 text-slate-400" />}
                {type.name.includes('NSFW') && <ImageIcon className="h-4 w-4 text-slate-400" />}
                {type.name.includes('Spam') && <Bot className="h-4 w-4 text-slate-400" />}
                <span className="text-sm text-slate-300">{type.name}</span>
              </div>

              <div className="text-sm text-slate-300">{type.volume}</div>

              <div className="text-sm text-slate-300">{type.autoResolved}</div>

              <div className="text-sm font-medium text-green-400">{type.accuracy}</div>

              <div>
                <Badge className={`text-xs ${
                  type.status === 'Optimized' 
                    ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500' 
                    : 'bg-yellow-500/20 text-yellow-400 border-yellow-500'
                }`}>
                  {type.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Bottom Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-slate-900/50 border-slate-800/50 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-yellow-500/20 rounded">
              <Zap className="h-5 w-5 text-yellow-500" />
            </div>
            <h2 className="text-lg font-semibold text-white">System Health</h2>
          </div>
          <p className="text-sm text-slate-300 mb-4">
            All AI processing nodes are operating at peak efficiency. Latency is currently 14ms (under 20ms target). Last model synchronization completed 4 minutes ago.
          </p>
        </Card>

        <Card className="bg-slate-900/50 border-slate-800/50 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-cyan-500/20 rounded">
              <Lightbulb className="h-5 w-5 text-cyan-500" />
            </div>
            <h2 className="text-lg font-semibold text-white">Optimization Tip</h2>
          </div>
          <p className="text-sm text-slate-300 mb-4">
            Automation for 'Spam & Bot Detection' can be increased by 15% if you approve the pending rule set in the Rules engine. Accuracy remains stable above threshold.
          </p>
        </Card>
      </div>
    </div>
  )
}
