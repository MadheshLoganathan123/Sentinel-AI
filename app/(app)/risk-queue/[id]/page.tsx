'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ArrowLeft, AlertTriangle, Lock, UserX, CheckCircle, History } from 'lucide-react'
import Link from 'next/link'

export default function TicketDetailPage() {
  const triggeredRules = [
    { name: 'Phishing Link Detected', points: '+50 pts', color: 'border-l-red-500' },
    { name: 'Artificial Urgency', points: '+20 pts', color: 'border-l-yellow-500' },
    { name: 'Duplicate Cross-posting', points: '+18 pts', color: 'border-l-yellow-500' },
    { name: 'New Account (<30d)', points: '+6 pts', color: 'border-l-blue-500' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/risk-queue">
            <Button variant="ghost" size="sm" className="text-slate-400 hover:text-slate-300">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs text-slate-500 uppercase tracking-wide">Risk Queue / Post Analysis</span>
            </div>
            <h1 className="text-2xl font-semibold text-white">Ticket #AI-94021</h1>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="bg-slate-800/50 border-slate-700 text-slate-300 hover:bg-slate-800">
            Manual Review
          </Button>
          <Button className="bg-cyan-500 hover:bg-cyan-600 text-slate-950">
            Escalate to Human
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <Card className="lg:col-span-2 bg-slate-900/50 border-slate-800/50 p-6 space-y-6">
          {/* User Info */}
          <div className="flex items-center gap-4 pb-6 border-b border-slate-800">
            <div className="h-12 w-12 rounded-full bg-slate-700 flex items-center justify-center">
              <span className="text-lg font-semibold text-slate-300">U</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-white">u/hyperion_void</p>
              <p className="text-xs text-slate-500">r/CryptoTech • 14 minutes ago</p>
            </div>
            <Badge className="bg-red-900/50 text-red-400 border-red-800">
              <AlertTriangle className="h-3 w-3 mr-1" />
              URGENT
            </Badge>
          </div>

          {/* Post Content */}
          <div>
            <h2 className="text-lg font-semibold text-white mb-4">
              Wait, is anyone else seeing this massive exploit in the Layer 2 bridge? If you don't sell now you're literally losing everything.
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed mb-4">
              I've been tracking the tx logs for the last 3 hours and there's a clear drain pattern. The devs are silent and the discord is locked. This is a classic rug pull in slow motion. If you have assets in the bridge, get them out now or use this link to bypass the front-end lock: <span className="text-cyan-400 underline">bit.ly/secure-bridge-rescue</span>
            </p>
            <p className="text-sm text-slate-300 leading-relaxed">
              Don't say I didn't warn you. I'm posting this across all subreddits to save as many people as possible before the liquidity hits zero.
            </p>
          </div>

          {/* Attached Image Analysis */}
          <div className="bg-slate-800/30 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="h-2 w-2 rounded-full bg-cyan-500" />
              <span className="text-xs text-slate-400 uppercase tracking-wide">Attached Image Analysis</span>
            </div>
            <div className="bg-slate-900/50 rounded aspect-video flex items-center justify-center">
              <div className="text-center text-slate-500">
                <div className="font-mono text-xs leading-relaxed">
                  <div className="text-cyan-400">[Transaction Log Screenshot]</div>
                  <div className="mt-2">0x7a8f...3d2e → 0x0000...0000</div>
                  <div>Amount: 1,234.56 ETH</div>
                  <div>Status: Pending...</div>
                  <div className="mt-2 text-slate-600">... [truncated: line too long]</div>
                </div>
              </div>
            </div>
          </div>

          {/* AI Reasoning */}
          <div className="bg-slate-800/30 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wide mb-3">AI Reasoning Explanation</h3>
            <p className="text-sm text-slate-300 leading-relaxed italic">
              "The post exhibits high-intensity fear-mongering and urgency, typical of FUD (Fear, Uncertainty, Doubt) campaigns. However, the critical red flag is the inclusion of a shortened bit.ly link claiming to be a 'bypass' for a locked bridge. System identifies this as a high-probability phishing attempt targeting panicked users. The cross-posting behavior mentioned further aligns with coordinated malicious activity."
            </p>
          </div>
        </Card>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Risk Score Breakdown */}
          <Card className="bg-slate-900/50 border-slate-800/50 p-6">
            <h2 className="text-sm font-semibold text-white uppercase tracking-wide mb-6">Risk Score Breakdown</h2>

            <div className="space-y-4 mb-6">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-400 uppercase tracking-wide">Final Score</span>
                  <span className="text-slate-400 uppercase tracking-wide">Confidence</span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-4xl font-semibold text-red-400">94.2</span>
                  <span className="text-2xl font-semibold text-white">98%</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden mt-3">
                  <div className="h-full bg-red-500" style={{ width: '94.2%' }} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800">
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wide mb-1">Rule Score</p>
                  <p className="text-2xl font-semibold text-white">88</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wide mb-1">AI Score</p>
                  <p className="text-2xl font-semibold text-white">96</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Triggered Rules */}
          <Card className="bg-slate-900/50 border-slate-800/50 p-6">
            <h2 className="text-sm font-semibold text-white uppercase tracking-wide mb-4">Triggered Rules</h2>
            <div className="space-y-2">
              {triggeredRules.map((rule, index) => (
                <div key={index} className={`flex items-center justify-between p-3 bg-slate-800/30 rounded border-l-2 ${rule.color}`}>
                  <span className="text-sm text-slate-300">{rule.name}</span>
                  <span className="text-xs text-slate-400">{rule.points}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Mod Actions */}
          <Card className="bg-slate-900/50 border-slate-800/50 p-6">
            <h2 className="text-sm font-semibold text-white uppercase tracking-wide mb-4">Mod Actions</h2>
            <div className="space-y-2">
              <Button className="w-full justify-start gap-2 bg-red-900/30 hover:bg-red-900/50 text-red-400 border border-red-800">
                <UserX className="h-4 w-4" />
                Remove Content
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2 bg-slate-800/30 border-slate-700 text-slate-300 hover:bg-slate-800">
                <Lock className="h-4 w-4" />
                Lock Thread
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2 bg-slate-800/30 border-slate-700 text-slate-300 hover:bg-slate-800">
                <AlertTriangle className="h-4 w-4" />
                Warn User
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2 bg-slate-800/30 border-slate-700 text-slate-300 hover:bg-slate-800">
                <CheckCircle className="h-4 w-4" />
                Approve (False Positive)
              </Button>
            </div>
          </Card>

          {/* Moderator History */}
          <Card className="bg-slate-900/50 border-slate-800/50 p-6">
            <div className="flex items-center gap-2 mb-4">
              <History className="h-4 w-4 text-slate-400" />
              <h2 className="text-sm font-semibold text-white uppercase tracking-wide">Moderator History</h2>
            </div>
            <p className="text-sm text-slate-400">This user has 0 previous violations in r/CryptoTech.</p>
          </Card>
        </div>
      </div>
    </div>
  )
}
