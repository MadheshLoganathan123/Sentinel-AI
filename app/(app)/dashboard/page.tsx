'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Calendar, RefreshCw, Clipboard, BarChart3, Lightbulb, Zap } from 'lucide-react'

export default function DashboardPage() {
  const stats = [
    { label: 'Posts Analyzed', value: '12,842', change: '+12%', trend: 'up' },
    { label: 'Comments Analyzed', value: '84,103', change: '+8%', trend: 'up' },
    { label: 'Posts Flagged', value: '1,024', change: '+4%', trend: 'up' },
    { label: 'Auto-Actions', value: '756', change: '+18%', trend: 'up' },
    { label: 'Queue Reduction', value: '94.2%', badge: 'Optimal', trend: 'stable' },
    { label: 'Avg Risk Score', value: '2.4', badge: 'Stable', trend: 'stable' },
  ]

  const activityFeed = [
    { type: 'Comment', author: 'u/throwaway_mod42', risk: 8.4, action: 'QUARANTINED', time: '2m', color: 'red' },
    { type: 'Post', author: 'u/crypto_believer', risk: 5.2, action: 'AI FLAGGED', time: '14m', color: 'yellow' },
    { type: 'Comment', author: 'u/friendly_neighbor', risk: 1.1, action: 'AUTO-CLEARED', time: '22m', color: 'green' },
    { type: 'Post', author: 'u/world_news_bot', risk: 4.8, action: 'MOD REVIEW', time: '45m', color: 'yellow' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white mb-1">System Overview</h1>
          <p className="text-sm text-slate-400">Real-time moderation performance and risk assessment metrics.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="bg-slate-800/50 border-slate-700 text-slate-300 hover:bg-slate-800">
            <Calendar className="h-4 w-4 mr-2" />
            Last 24 Hours
          </Button>
          <Button className="bg-cyan-500 hover:bg-cyan-600 text-slate-950">
            <RefreshCw className="h-4 w-4 mr-2" />
            Sync Dashboard
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="bg-slate-900/50 border-slate-800/50 p-4">
            <div className="space-y-2">
              <p className="text-xs text-slate-400 uppercase tracking-wide">{stat.label}</p>
              <div className="flex items-baseline justify-between">
                <p className="text-2xl font-semibold text-white">{stat.value}</p>
                {stat.change && (
                  <span className="text-xs text-cyan-400">{stat.change}</span>
                )}
                {stat.badge && (
                  <Badge variant="secondary" className="text-xs bg-cyan-500/20 text-cyan-400 border-0">
                    {stat.badge}
                  </Badge>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Live Activity Feed */}
        <Card className="lg:col-span-2 bg-slate-900/50 border-slate-800/50 p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 bg-cyan-500 rounded-full animate-pulse" />
              <h2 className="text-lg font-semibold text-white">Live Activity Feed</h2>
            </div>
            <span className="text-xs text-slate-400">Last Update: 12:44:02 PM</span>
          </div>

          <div className="space-y-3">
            <div className="grid grid-cols-[100px_150px_80px_150px_100px] gap-4 text-xs text-slate-500 uppercase tracking-wide pb-3 border-b border-slate-800">
              <div>Content Type</div>
              <div>Author</div>
              <div>Risk Score</div>
              <div>Action taken</div>
              <div>Times</div>
            </div>

            {activityFeed.map((item, index) => (
              <div key={index} className="grid grid-cols-[100px_150px_80px_150px_100px] gap-4 items-center py-3 border-l-2 border-transparent hover:border-cyan-500 hover:bg-slate-800/30 transition-all pl-3 -ml-3">
                <div className="flex items-center gap-2 text-slate-300">
                  <Clipboard className="h-4 w-4" />
                  <span className="text-sm">{item.type}</span>
                </div>
                <div className="text-sm text-slate-400">{item.author}</div>
                <div className="flex items-center gap-2">
                  <div className={`h-1.5 w-1.5 rounded-full ${
                    item.color === 'red' ? 'bg-red-500' :
                    item.color === 'yellow' ? 'bg-yellow-500' :
                    'bg-green-500'
                  }`} />
                  <span className="text-sm font-medium text-white">{item.risk}</span>
                </div>
                <div>
                  <Badge className={`text-xs ${
                    item.action === 'QUARANTINED' ? 'bg-red-900/50 text-red-400 border-red-800' :
                    item.action === 'AI FLAGGED' ? 'bg-yellow-900/50 text-yellow-400 border-yellow-800' :
                    item.action === 'AUTO-CLEARED' ? 'bg-green-900/50 text-green-400 border-green-800' :
                    'bg-slate-800 text-slate-300 border-slate-700'
                  }`}>
                    {item.action}
                  </Badge>
                </div>
                <div className="text-sm text-slate-500">{item.time}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 text-center">
            <Button variant="ghost" className="text-cyan-400 hover:text-cyan-300 hover:bg-slate-800/50">
              View All Activity Log
            </Button>
          </div>
        </Card>

        {/* Quick Actions & AI Insights */}
        <div className="space-y-6">
          <Card className="bg-slate-900/50 border-slate-800/50 p-6">
            <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" className="flex flex-col items-center gap-2 h-auto py-4 bg-slate-800/30 border-slate-700 hover:bg-slate-800">
                <Clipboard className="h-5 w-5 text-cyan-400" />
                <span className="text-xs text-slate-300">View Risk Queue</span>
              </Button>
              <Button variant="outline" className="flex flex-col items-center gap-2 h-auto py-4 bg-slate-800/30 border-slate-700 hover:bg-slate-800">
                <Zap className="h-5 w-5 text-cyan-400" />
                <span className="text-xs text-slate-300">Configure Rules</span>
              </Button>
              <Button variant="outline" className="flex flex-col items-center gap-2 h-auto py-4 bg-slate-800/30 border-slate-700 hover:bg-slate-800">
                <BarChart3 className="h-5 w-5 text-cyan-400" />
                <span className="text-xs text-slate-300">View Analytics</span>
              </Button>
              <Button variant="outline" className="flex flex-col items-center gap-2 h-auto py-4 bg-slate-800/30 border-slate-700 hover:bg-slate-800">
                <Lightbulb className="h-5 w-5 text-cyan-400" />
                <span className="text-xs text-slate-300">Test Analyzer</span>
              </Button>
            </div>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800/50 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb className="h-5 w-5 text-yellow-500" />
              <h2 className="text-lg font-semibold text-white">AI Insights</h2>
            </div>
            <p className="text-sm text-slate-300 mb-4">
              Toxic interactions are up 14% in the last 2 hours. Suggest enabling 'Strict Mode' for the next 4 hours.
            </p>
            <Button className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200">
              Enable Strict Mode
            </Button>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800/50 p-6">
            <h2 className="text-lg font-semibold text-white mb-3">System Health</h2>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-400">All nodes operational</span>
                  <span className="text-green-400">99.98%</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-cyan-500" style={{ width: '99.98%' }} />
                </div>
              </div>
              <p className="text-xs text-slate-500">ALL NODES OPERATIONAL</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
