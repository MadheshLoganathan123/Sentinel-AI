'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { Plus, MoreVertical } from 'lucide-react'

export default function RulesPage() {
  const rules = [
    {
      name: 'Toxicity Threshold',
      description: 'Global filter for hate speech',
      condition: 'AI_SENTIMENT < -0.90',
      action: 'FLAG & REVIEW',
      actionBadge: 'bg-red-900/50 text-red-400 border-red-800',
      triggered: '428 times',
      enabled: true
    },
    {
      name: 'Spam Link Detection',
      description: 'External links from low-karma users',
      condition: 'URL_FREQ > 3 && KARMA < 50',
      action: 'SHADOW-BAN',
      actionBadge: 'bg-slate-800 text-slate-300 border-slate-700',
      triggered: '1.92k times',
      enabled: true
    },
    {
      name: 'Self-Promo Restriction',
      description: 'Limits frequency of youtube links',
      condition: 'DOMAIN == "youtube.com"',
      action: 'SOFT DELETE',
      actionBadge: 'bg-blue-900/50 text-blue-400 border-blue-800',
      triggered: '0 times',
      enabled: false
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white mb-1">Rule Configuration</h1>
          <p className="text-sm text-slate-400">Define logic for automated content moderation and AI-driven flagging.</p>
        </div>
        <Button className="bg-cyan-500 hover:bg-cyan-600 text-slate-950">
          <Plus className="h-4 w-4 mr-2" />
          Add Rule
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Builder */}
        <Card className="lg:col-span-2 bg-slate-900/50 border-slate-800/50 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-sm font-semibold text-white uppercase tracking-wide">Quick Builder</h2>
            <Badge variant="outline" className="text-xs bg-slate-800/50 text-slate-400 border-slate-700">
              Draft-2024-v1
            </Badge>
          </div>

          <div className="space-y-6">
            {/* IF Condition */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="h-2 w-2 rounded-full bg-red-500" />
                <label className="text-xs text-slate-400 uppercase tracking-wide">IF Condition</label>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <Select defaultValue="sentiment">
                  <SelectTrigger className="bg-slate-800/50 border-slate-700 text-slate-300">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sentiment">AI Sentiment</SelectItem>
                    <SelectItem value="toxicity">Toxicity Score</SelectItem>
                    <SelectItem value="spam">Spam Score</SelectItem>
                  </SelectContent>
                </Select>

                <Select defaultValue="less">
                  <SelectTrigger className="bg-slate-800/50 border-slate-700 text-slate-300">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="less">is Less Than</SelectItem>
                    <SelectItem value="greater">is Greater Than</SelectItem>
                    <SelectItem value="equal">is Equal To</SelectItem>
                  </SelectContent>
                </Select>

                <Input 
                  defaultValue="-0.85 (Toxic)"
                  className="bg-slate-800/50 border-slate-700 text-slate-300"
                />
              </div>
            </div>

            {/* THEN Action */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="h-2 w-2 rounded-full bg-yellow-500" />
                <label className="text-xs text-slate-400 uppercase tracking-wide">THEN Action</label>
              </div>
              <Select defaultValue="flag">
                <SelectTrigger className="bg-slate-800/50 border-slate-700 text-slate-300">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="flag">Flag for Manual Review & Alert Mod</SelectItem>
                  <SelectItem value="remove">Remove Content</SelectItem>
                  <SelectItem value="ban">Ban User</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-4">
              <Button variant="ghost" className="text-slate-400 hover:text-slate-300">
                Clear
              </Button>
              <Button className="bg-cyan-500 hover:bg-cyan-600 text-slate-950">
                Save logic
              </Button>
            </div>
          </div>
        </Card>

        {/* Automation Health */}
        <Card className="bg-slate-900/50 border-slate-800/50 p-6">
          <h2 className="text-sm font-semibold text-white uppercase tracking-wide mb-6">Automation Health</h2>
          <p className="text-sm text-slate-400 mb-6">Real-time status of active rules across the network.</p>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-400">Active Rules</span>
                <span className="text-2xl font-semibold text-white">14</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-400">Daily Interventions</span>
                <span className="text-2xl font-semibold text-cyan-400">1,208</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-400">Accuracy Rate</span>
                <span className="text-2xl font-semibold text-green-400">98.4%</span>
              </div>
            </div>

            <div className="pt-4">
              <div className="aspect-square bg-slate-800/30 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="relative w-32 h-32 mx-auto">
                    <svg className="transform -rotate-90" viewBox="0 0 120 120">
                      <circle cx="60" cy="60" r="54" fill="none" stroke="#1e293b" strokeWidth="8" />
                      <circle 
                        cx="60" cy="60" r="54" 
                        fill="none" 
                        stroke="#06b6d4" 
                        strokeWidth="8"
                        strokeDasharray="339.292"
                        strokeDashoffset="84.823"
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-2xl font-semibold text-white">75%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Rules Table */}
      <Card className="bg-slate-900/50 border-slate-800/50 p-6">
        <div className="space-y-4">
          {/* Table Header */}
          <div className="grid grid-cols-[250px_200px_150px_120px_100px_80px] gap-4 text-xs text-slate-500 uppercase tracking-wide pb-3 border-b border-slate-800">
            <div>Rule Name</div>
            <div>Condition</div>
            <div>Action</div>
            <div>Triggered</div>
            <div>Status</div>
            <div>Options</div>
          </div>

          {/* Table Rows */}
          {rules.map((rule, index) => (
            <div key={index} className="grid grid-cols-[250px_200px_150px_120px_100px_80px] gap-4 items-center py-4 border-l-2 border-transparent hover:border-cyan-500 hover:bg-slate-800/30 transition-all pl-3 -ml-3">
              <div>
                <p className="text-sm font-medium text-white mb-1">{rule.name}</p>
                <p className="text-xs text-slate-500">{rule.description}</p>
              </div>

              <div className="text-sm font-mono text-slate-400">{rule.condition}</div>

              <div>
                <Badge className={`text-xs ${rule.actionBadge}`}>
                  {rule.action}
                </Badge>
              </div>

              <div className="text-sm text-slate-300">{rule.triggered}</div>

              <div>
                <Switch checked={rule.enabled} className="data-[state=checked]:bg-cyan-500" />
              </div>

              <div>
                <Button variant="ghost" size="sm" className="text-slate-400 hover:text-slate-300">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
