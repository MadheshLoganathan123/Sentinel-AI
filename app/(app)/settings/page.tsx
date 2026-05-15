'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Slider } from '@/components/ui/slider'
import { Checkbox } from '@/components/ui/checkbox'
import { BarChart3, Bell, Zap, Cpu } from 'lucide-react'

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white mb-1">System Settings</h1>
          <p className="text-sm text-slate-400">Configure AI sensitivity thresholds and automated action protocols.</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">Automation</span>
          <Switch defaultChecked className="data-[state=checked]:bg-cyan-500" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Risk Threshold */}
        <Card className="lg:col-span-2 bg-slate-900/50 border-slate-800/50 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-slate-800 rounded">
              <BarChart3 className="h-5 w-5 text-cyan-400" />
            </div>
            <h2 className="text-lg font-semibold text-white">Risk Threshold</h2>
          </div>

          <p className="text-sm text-slate-400 mb-6">
            Define the minimum AI confidence score required to flag content for manual review. Lower thresholds increase security but may cause more false positives.
          </p>

          <div className="space-y-6">
            <div>
              <div className="flex justify-between items-center mb-4">
                <label className="text-sm text-slate-300">Sensitivity Level</label>
                <Badge variant="outline" className="bg-cyan-500/20 text-cyan-400 border-cyan-500">
                  85% Confidence
                </Badge>
              </div>
              <Slider 
                defaultValue={[85]} 
                max={100} 
                step={1}
                className="[&_[role=slider]]:bg-cyan-500 [&_[role=slider]]:border-cyan-500"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-2">
                <span>PERMISSIVE</span>
                <span>BALANCED</span>
                <span>STRICT</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Notification Preferences */}
        <Card className="bg-slate-900/50 border-slate-800/50 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-slate-800 rounded">
              <Bell className="h-5 w-5 text-cyan-400" />
            </div>
            <h2 className="text-lg font-semibold text-white">Notification Preferences</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-slate-800/30 rounded">
              <label htmlFor="high-risk" className="text-sm text-slate-300 cursor-pointer">
                Push alerts for High Risk items
              </label>
              <Checkbox id="high-risk" defaultChecked className="border-slate-600" />
            </div>

            <div className="flex items-center justify-between p-3 bg-slate-800/30 rounded">
              <label htmlFor="daily-digest" className="text-sm text-slate-300 cursor-pointer">
                Daily AI performance digest
              </label>
              <Checkbox id="daily-digest" defaultChecked className="border-slate-600" />
            </div>

            <div className="flex items-center justify-between p-3 bg-slate-800/30 rounded">
              <label htmlFor="emergency" className="text-sm text-slate-300 cursor-pointer">
                Emergency lockdown alerts
              </label>
              <Checkbox id="emergency" className="border-slate-600" />
            </div>

            <div className="flex items-center justify-between p-3 bg-slate-800/30 rounded">
              <label htmlFor="weekly-audit" className="text-sm text-slate-300 cursor-pointer">
                Weekly moderator audit logs
              </label>
              <Checkbox id="weekly-audit" defaultChecked className="border-slate-600" />
            </div>
          </div>

          <Button className="w-full mt-6 bg-slate-700 hover:bg-slate-600 text-slate-200">
            Configure Slack Integration
          </Button>
        </Card>
      </div>

      {/* Automated Protocols */}
      <Card className="bg-slate-900/50 border-slate-800/50 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-slate-800 rounded">
            <Zap className="h-5 w-5 text-cyan-400" />
          </div>
          <h2 className="text-lg font-semibold text-white">Automated Protocols</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-slate-800/30 rounded">
              <div>
                <p className="text-sm font-medium text-white mb-1">Enable auto-remove</p>
                <p className="text-xs text-slate-500">Automatically hide posts that exceed 95% risk score.</p>
              </div>
              <Switch className="data-[state=checked]:bg-cyan-500" />
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-800/30 rounded">
              <div>
                <p className="text-sm font-medium text-white mb-1">Enable auto-comment</p>
                <p className="text-xs text-slate-500">Post AI-generated explanation when content is flagged.</p>
              </div>
              <Switch defaultChecked className="data-[state=checked]:bg-cyan-500" />
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-slate-800/30 rounded">
              <div>
                <p className="text-sm font-medium text-white mb-1">Enable toxicity detection</p>
                <p className="text-xs text-slate-500">Scan for aggressive or harmful language patterns.</p>
              </div>
              <Switch defaultChecked className="data-[state=checked]:bg-cyan-500" />
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-800/30 rounded">
              <div>
                <p className="text-sm font-medium text-white mb-1">Enable spam detection</p>
                <p className="text-xs text-slate-500">Detect repetitive patterns and high-frequency bot behavior.</p>
              </div>
              <Switch defaultChecked className="data-[state=checked]:bg-cyan-500" />
            </div>
          </div>
        </div>
      </Card>

      {/* Model Status */}
      <Card className="bg-slate-900/50 border-slate-800/50 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-slate-800 rounded">
            <Cpu className="h-5 w-5 text-cyan-400" />
          </div>
          <h2 className="text-lg font-semibold text-white">Model Status</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p className="text-xs text-slate-400 uppercase tracking-wide mb-2">Active Model:</p>
            <p className="text-lg font-semibold text-white">Sentinel-v4.2-Pro</p>
          </div>

          <div>
            <p className="text-xs text-slate-400 uppercase tracking-wide mb-2">Last Training:</p>
            <p className="text-lg font-semibold text-white">14h ago</p>
          </div>

          <div>
            <p className="text-xs text-slate-400 uppercase tracking-wide mb-2">Uptime:</p>
            <p className="text-lg font-semibold text-green-400">99.98%</p>
          </div>
        </div>

        <Button className="mt-6 bg-cyan-500 hover:bg-cyan-600 text-slate-950">
          Update Algorithm
        </Button>

        <div className="mt-6 p-4 bg-slate-800/30 rounded">
          <div className="aspect-video bg-slate-900/50 rounded flex items-center justify-center">
            <div className="text-center">
              <div className="w-48 h-48 mx-auto relative">
                <svg viewBox="0 0 200 200" className="animate-pulse">
                  <defs>
                    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{ stopColor: '#06b6d4', stopOpacity: 0.8 }} />
                      <stop offset="100%" style={{ stopColor: '#3b82f6', stopOpacity: 0.3 }} />
                    </linearGradient>
                  </defs>
                  {[...Array(20)].map((_, i) => (
                    <circle
                      key={i}
                      cx={100 + Math.cos(i * 0.314) * (30 + Math.random() * 40)}
                      cy={100 + Math.sin(i * 0.314) * (30 + Math.random() * 40)}
                      r={2 + Math.random() * 3}
                      fill="url(#grad)"
                      opacity={0.3 + Math.random() * 0.7}
                    />
                  ))}
                  {[...Array(15)].map((_, i) => (
                    <line
                      key={i}
                      x1={100 + Math.cos(i * 0.4) * 30}
                      y1={100 + Math.sin(i * 0.4) * 30}
                      x2={100 + Math.cos((i + 1) * 0.4) * 50}
                      y2={100 + Math.sin((i + 1) * 0.4) * 50}
                      stroke="#06b6d4"
                      strokeWidth="0.5"
                      opacity="0.2"
                    />
                  ))}
                </svg>
              </div>
              <Badge className="mt-4 bg-cyan-500 text-slate-950 border-0">
                SENTINEL ENGINE
              </Badge>
            </div>
          </div>
        </div>
      </Card>

      {/* Save Actions */}
      <div className="flex items-center justify-between p-4 bg-slate-900/50 border border-slate-800/50 rounded-lg">
        <div className="flex items-center gap-2 text-sm text-slate-400">
          <div className="h-2 w-2 rounded-full bg-green-500" />
          All changes synced to cloud
        </div>
        <div className="flex gap-3">
          <Button variant="ghost" className="text-slate-400 hover:text-slate-300">
            Discard
          </Button>
          <Button className="bg-cyan-500 hover:bg-cyan-600 text-slate-950">
            Save Config
          </Button>
        </div>
      </div>
    </div>
  )
}
