'use client'

import { useMemo, useState } from 'react'
import {
  ArrowRight,
  Bot,
  Check,
  ChevronRight,
  CircleAlert,
  CloudDownload,
  Code2,
  FileCheck2,
  FileUp,
  Link2,
  LockKeyhole,
  PlugZap,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  Trophy,
  Upload,
  Webhook,
} from 'lucide-react'

const connectors = [
  { name: 'MCP Server', type: 'AI agents', status: 'Ready', icon: Bot, detail: 'Verified resources and guarded tools' },
  { name: 'OpenAPI / REST', type: 'Applications', status: 'Ready', icon: Code2, detail: 'Versioned endpoints for trade records' },
  { name: 'Signed Webhooks', type: 'Events', status: 'Ready', icon: Webhook, detail: 'Replay-safe event delivery' },
  { name: 'Vercel Connect', type: 'Credentials', status: 'Boundary', icon: Link2, detail: 'Managed tokens when a provider is connected' },
]

const missions = [
  { title: 'Verify your first catalog', progress: 3, total: 5, points: 120, tone: 'blue' },
  { title: 'Export an agent-ready pack', progress: 1, total: 1, points: 250, tone: 'green' },
  { title: 'Complete a trade document set', progress: 2, total: 4, points: 180, tone: 'clay' },
]

const records = [
  { name: 'Blue Bahia Quartzite', kind: 'Catalog record', source: 'Local demo', status: 'Verified', updated: 'Today, 09:42' },
  { name: 'Packing list template', kind: 'Trade document', source: 'Blue Bay schema v1', status: 'Review', updated: 'Yesterday' },
  { name: 'Kerala origin profile', kind: 'Provenance record', source: 'Manual entry', status: 'Verified', updated: 'Yesterday' },
]

export function TradeCommandCenter() {
  const [activeTab, setActiveTab] = useState<'overview' | 'connectors' | 'trade' | 'prompt'>('overview')
  const [query, setQuery] = useState('')
  const [exported, setExported] = useState(false)
  const [points, setPoints] = useState(680)
  const filteredConnectors = useMemo(() => connectors.filter((connector) => `${connector.name} ${connector.type}`.toLowerCase().includes(query.toLowerCase())), [query])

  function exportPack() {
    setExported(true)
    setPoints((current) => current + 250)
  }

  return (
    <main className="command-shell">
      <div className="command-topline"><span>BLUE BAY / TRADE OPERATING SYSTEM</span><span className="demo-label"><span className="status-dot" /> Local demo mode — no live providers connected</span></div>
      <header className="command-header">
        <a className="logo" href="#top" aria-label="Blue Bay Minerals home"><span>BB</span><strong>BLUE BAY<br />MINERALS</strong></a>
        <nav className="command-tabs" aria-label="Trade workspace"><button className={activeTab === 'overview' ? 'active' : ''} onClick={() => setActiveTab('overview')}>Command center</button><button className={activeTab === 'connectors' ? 'active' : ''} onClick={() => setActiveTab('connectors')}>Connectors</button><button className={activeTab === 'trade' ? 'active' : ''} onClick={() => setActiveTab('trade')}>Trade desk</button><button className={activeTab === 'prompt' ? 'active' : ''} onClick={() => setActiveTab('prompt')}>Prompt lab</button></nav>
        <div className="command-user"><span className="avatar">AB</span><span>Admin workspace</span><ChevronRight size={15} /></div>
      </header>

      <section className="command-hero"><div><p className="kicker">INDIA → THE WORLD / VERIFIED BY DESIGN</p><h1>Move good<br /><em>material.</em></h1><p className="command-lede">One place to connect agents, prepare trade documents and move from a verified source record to a global buyer.</p><div className="hero-actions"><button className="primary-action" onClick={exportPack}><CloudDownload size={16} /> {exported ? 'Pack exported' : 'Export agent pack'}</button><button className="secondary-action" onClick={() => setActiveTab('connectors')}><PlugZap size={16} /> Connect a system</button></div></div><div className="readiness-card"><div className="readiness-head"><span>Export readiness</span><strong>72%</strong></div><div className="progress-track"><span style={{ width: '72%' }} /></div><ul><li><Check size={15} /> Catalog provenance mapped</li><li><Check size={15} /> Document schemas validated</li><li className="pending"><CircleAlert size={15} /> Human review required for compliance</li></ul></div></section>

      <div className="command-content">
        {activeTab === 'overview' && <><section className="metrics-grid"><Metric label="Verified records" value="24" note="+6 this week" /><Metric label="Connected surfaces" value="4" note="Contract-ready" /><Metric label="Open reviews" value="3" note="Needs a human" /><Metric label="Mission points" value={points.toLocaleString()} note="Level 04 · Pathfinder" /></section><section className="command-columns"><div className="panel"><div className="panel-heading"><div><p className="eyebrow">RECENT RECORDS</p><h2>Source of truth.</h2></div><button className="panel-link" onClick={() => setActiveTab('trade')}>Open trade desk <ArrowRight size={14} /></button></div><div className="record-list">{records.map((record) => <div className="record-row" key={record.name}><div className="record-icon"><FileCheck2 size={17} /></div><div className="record-main"><strong>{record.name}</strong><span>{record.kind} · {record.source}</span></div><span className={`record-status ${record.status === 'Review' ? 'review' : ''}`}>{record.status}</span><time>{record.updated}</time></div>)}</div></div><div className="panel mission-panel"><div className="panel-heading"><div><p className="eyebrow">PROGRESS LOOP</p><h2>Good work compounds.</h2></div><Trophy size={20} /></div><div className="level-line"><strong>Level 04</strong><span>{points} / 1,000 points</span></div><div className="progress-track small"><span style={{ width: `${Math.min(points / 10, 100)}%` }} /></div><div className="mission-list">{missions.map((mission) => <div className="mission" key={mission.title}><div className={`mission-mark ${mission.tone}`}><Sparkles size={15} /></div><div><strong>{mission.title}</strong><span>{mission.progress}/{mission.total} complete · +{mission.points} pts</span></div></div>)}</div></div></section></>}

        {activeTab === 'connectors' && <section className="workspace-section"><WorkspaceHeader eyebrow="AGENT CONNECTORS" title="Every system, one contract." description="Connect AI agents and applications through explicit capabilities, scopes and audit trails. Nothing is marked live until a provider is actually configured." /><div className="connector-search"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search connectors" aria-label="Search connectors" /></div><div className="connector-grid">{filteredConnectors.map((connector) => <article className="connector-card" key={connector.name}><div className="connector-card-top"><div className="connector-icon"><connector.icon size={20} /></div><span className="connector-state"><span className="status-dot" /> {connector.status}</span></div><h3>{connector.name}</h3><p>{connector.detail}</p><div className="connector-footer"><span>{connector.type}</span><button onClick={() => setActiveTab('trade')}>View contract <ArrowRight size={14} /></button></div></article>)}</div><div className="security-note"><ShieldCheck size={19} /><div><strong>Designed not to hallucinate</strong><span>Agent responses carry record IDs, provenance and review status. External side effects are blocked until an authorized human confirms them.</span></div></div></section>}

        {activeTab === 'trade' && <section className="workspace-section"><WorkspaceHeader eyebrow="TRADE DESK" title="Prepare the next shipment." description="Import clean records, validate documents and export a portable package for buyers, agents or your internal systems." /><div className="trade-workflow"><article className="workflow-card"><div className="workflow-number">01</div><Upload size={22} /><h3>Import records</h3><p>CSV, JSON, Markdown or a ZIP package. Preview errors before they touch your workspace.</p><button className="secondary-action"><FileUp size={15} /> Choose a file</button></article><article className="workflow-card featured"><div className="workflow-number">02</div><ShieldCheck size={22} /><h3>Validate & review</h3><p>Map provenance, check required fields and route compliance decisions to a human.</p><button className="primary-action" onClick={() => setActiveTab('prompt')}>Open review queue <ArrowRight size={15} /></button></article><article className="workflow-card"><div className="workflow-number">03</div><CloudDownload size={22} /><h3>Export anywhere</h3><p>Produce agent-ready JSON, partner CSV, Markdown briefs or a versioned ZIP archive.</p><button className="secondary-action" onClick={exportPack}>{exported ? 'Exported successfully' : 'Build export pack'} <ArrowRight size={15} /></button></article></div><div className="format-strip"><span>SUPPORTED FORMATS</span><strong>JSON</strong><strong>CSV</strong><strong>MARKDOWN</strong><strong>ZIP PACKAGE</strong><span className="version">Schema v1.0 · idempotent · auditable</span></div></section>}

        {activeTab === 'prompt' && <section className="workspace-section"><WorkspaceHeader eyebrow="PROMPT LAB" title="Useful, grounded AI." description="Reusable prompts retrieve only verified records, state what is missing and return drafts that are clearly marked for review." /><div className="prompt-layout"><div className="prompt-list"><button className="prompt-item active"><Sparkles size={17} /><span><strong>Draft a buyer brief</strong><small>Catalog + provenance → Markdown</small></span><ChevronRight size={15} /></button><button className="prompt-item"><FileCheck2 size={17} /><span><strong>Check a document set</strong><small>Packing list + invoice → issues</small></span><ChevronRight size={15} /></button><button className="prompt-item"><Bot size={17} /><span><strong>Prepare an agent handoff</strong><small>Verified records → MCP resource</small></span><ChevronRight size={15} /></button></div><div className="prompt-preview"><div className="prompt-preview-head"><span><Sparkles size={15} /> Prompt v1.2</span><span className="review-pill"><CircleAlert size={13} /> Human review</span></div><p className="prompt-label">SYSTEM GUARDRAIL</p><p>Use only records with <strong>verified</strong> provenance. Cite each claim with its record ID. If a required field is absent, say “not provided” and ask for it. Never infer tax, compliance, pricing or shipping facts.</p><div className="prompt-result"><p className="prompt-label">DRAFT OUTPUT</p><strong>Blue Bahia Quartzite · BBM-001</strong><span>Origin: Kerala coast, India · Status: verified</span><span className="missing"><CircleAlert size={13} /> HS code not provided — review required</span></div></div></div></section>}
      </div>
    </main>
  )
}

function Metric({ label, value, note }: { label: string; value: string; note: string }) { return <div className="metric"><span>{label}</span><strong>{value}</strong><small>{note}</small></div> }
function WorkspaceHeader({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) { return <div className="workspace-header"><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div><p>{description}</p></div> }
