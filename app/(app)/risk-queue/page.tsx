'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Calendar, Download, CheckSquare, FileText, MessageSquare, Image as ImageIcon, ChevronLeft, ChevronRight } from 'lucide-react'

export default function RiskQueuePage() {
  const queueItems = [
    {
      type: 'text',
      content: '"I will find where you...',
      id: 'CID_18291',
      author: 'user_alpha_7',
      authorBadge: 'U',
      risk: 94,
      rules: ['THREAT_DIRECT', 'HARASSMENT'],
      action: 'Permanent Ban',
      status: 'Pending Review',
      statusColor: 'yellow'
    },
    {
      type: 'text',
      content: 'Post: "The hidden...',
      id: 'PID_12833',
      author: 'neo_thinker',
      authorBadge: 'N',
      risk: 62,
      rules: ['MISINFO_POTENTIAL'],
      action: 'Add Warning Label',
      status: 'Pending Review',
      statusColor: 'yellow'
    },
    {
      type: 'media',
      content: 'Media:...',
      id: 'MID_44510',
      author: 'kate_92',
      authorBadge: 'K',
      risk: 14,
      rules: ['SENSITIVE_LOW'],
      action: 'No Action',
      status: 'Clear',
      statusColor: 'green'
    },
    {
      type: 'text',
      content: '"Spam link:...',
      id: 'CID_18302',
      author: 'bot_catcher',
      authorBadge: 'B',
      risk: 89,
      rules: ['SPAM_PHISHING', 'MALICIOUS_LINK'],
      action: 'Delete & IP Shadowban',
      status: 'Escalated to Tier 2',
      statusColor: 'red'
    },
  ]

  const metrics = [
    { label: 'UNRESOLVED HIGH RISK', value: '42', color: 'text-red-400' },
    { label: 'AVG. RESPONSE TIME', value: '2.4m', color: 'text-cyan-400' },
    { label: 'AUTO-RESOLVED (24H)', value: '1,892', color: 'text-green-400' },
    { label: 'AI CONFIDENCE AVG', value: '98.2%', color: 'text-green-400' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white mb-1">Risk Queue</h1>
          <p className="text-sm text-slate-400">Review flagged content and take immediate enforcement action.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button className="bg-cyan-500 hover:bg-cyan-600 text-slate-950">
            <CheckSquare className="h-4 w-4 mr-2" />
            Batch Approve
          </Button>
          <Button variant="outline" className="bg-slate-800/50 border-slate-700 text-slate-300 hover:bg-slate-800">
            <Download className="h-4 w-4 mr-2" />
            Export Logs
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="bg-slate-900/50 border-slate-800/50 p-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 uppercase tracking-wide">Risk Level:</span>
            <Select defaultValue="all">
              <SelectTrigger className="w-40 bg-slate-800/50 border-slate-700 text-slate-300">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Severities</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 uppercase tracking-wide">Date Range:</span>
            <Button variant="outline" className="bg-slate-800/50 border-slate-700 text-slate-300 hover:bg-slate-800">
              <Calendar className="h-4 w-4 mr-2" />
              Last 24 Hours
            </Button>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <Checkbox id="unresolved" className="border-slate-600" />
            <label htmlFor="unresolved" className="text-sm text-slate-300 cursor-pointer">
              Unresolved Only
            </label>
          </div>

          <Button variant="ghost" className="text-slate-400 hover:text-slate-300">
            Clear Filters
          </Button>
        </div>
      </Card>

      {/* Queue Table */}
      <Card className="bg-slate-900/50 border-slate-800/50 p-6">
        <div className="space-y-4">
          {/* Table Header */}
          <div className="grid grid-cols-[80px_120px_80px_180px_150px_120px] gap-4 text-xs text-slate-500 uppercase tracking-wide pb-3 border-b border-slate-800">
            <div>Content Type</div>
            <div>Author</div>
            <div>Risk Score</div>
            <div>Triggered Rules</div>
            <div>Suggested Action</div>
            <div>Status</div>
          </div>

          {/* Table Rows */}
          {queueItems.map((item, index) => (
            <div key={index} className="grid grid-cols-[80px_120px_80px_180px_150px_120px] gap-4 items-center py-4 border-l-2 border-transparent hover:border-cyan-500 hover:bg-slate-800/30 transition-all pl-3 -ml-3 cursor-pointer">
              <div className="flex items-center gap-2">
                {item.type === 'text' ? (
                  <FileText className="h-4 w-4 text-slate-400" />
                ) : item.type === 'media' ? (
                  <ImageIcon className="h-4 w-4 text-slate-400" />
                ) : (
                  <MessageSquare className="h-4 w-4 text-slate-400" />
                )}
                <div>
                  <p className="text-sm text-slate-300 truncate max-w-[100px]">{item.content}</p>
                  <p className="text-xs text-slate-500">ID: {item.id}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="h-6 w-6 rounded-full bg-slate-700 flex items-center justify-center text-xs text-slate-300">
                  {item.authorBadge}
                </div>
                <span className="text-sm text-slate-400">{item.author}</span>
              </div>

              <div className="flex items-center gap-2">
                <div className={`h-8 w-8 rounded flex items-center justify-center font-semibold ${
                  item.risk >= 80 ? 'bg-red-900/50 text-red-400' :
                  item.risk >= 50 ? 'bg-yellow-900/50 text-yellow-400' :
                  'bg-green-900/50 text-green-400'
                }`}>
                  {item.risk}
                </div>
                <div className={`h-1 flex-1 rounded-full ${
                  item.risk >= 80 ? 'bg-red-500' :
                  item.risk >= 50 ? 'bg-yellow-500' :
                  'bg-green-500'
                }`} style={{ width: `${item.risk}%` }} />
              </div>

              <div className="flex flex-wrap gap-1">
                {item.rules.map((rule, i) => (
                  <Badge key={i} className={`text-xs ${
                    rule.includes('THREAT') || rule.includes('HARASSMENT') ? 'bg-red-900/50 text-red-400 border-red-800' :
                    rule.includes('MISINFO') ? 'bg-yellow-900/50 text-yellow-400 border-yellow-800' :
                    rule.includes('SPAM') || rule.includes('MALICIOUS') ? 'bg-red-900/50 text-red-400 border-red-800' :
                    'bg-green-900/50 text-green-400 border-green-800'
                  }`}>
                    {rule}
                  </Badge>
                ))}
              </div>

              <div className="text-sm text-yellow-400">{item.action}</div>

              <div className="flex items-center gap-2">
                <div className={`h-2 w-2 rounded-full ${
                  item.statusColor === 'red' ? 'bg-red-500' :
                  item.statusColor === 'yellow' ? 'bg-yellow-500' :
                  'bg-green-500'
                }`} />
                <span className="text-sm text-slate-300">{item.status}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-800">
          <p className="text-xs text-slate-500">SHOWING 1-50 OF 1,248 ITEMS</p>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="bg-slate-800/50 border-slate-700 text-slate-300">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" className="bg-cyan-500/20 border-cyan-500 text-cyan-400">
              1
            </Button>
            <Button variant="outline" size="sm" className="bg-slate-800/50 border-slate-700 text-slate-300">
              2
            </Button>
            <Button variant="outline" size="sm" className="bg-slate-800/50 border-slate-700 text-slate-300">
              3
            </Button>
            <Button variant="outline" size="sm" className="bg-slate-800/50 border-slate-700 text-slate-300">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => (
          <Card key={index} className="bg-slate-900/50 border-slate-800/50 p-5">
            <p className="text-xs text-slate-400 uppercase tracking-wide mb-2">{metric.label}</p>
            <p className={`text-3xl font-semibold ${metric.color}`}>{metric.value}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}
