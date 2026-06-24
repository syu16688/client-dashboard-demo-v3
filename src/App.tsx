import { useState } from 'react'
import {
  CLIENTS, PLANS, ADMIN_USER, money, shortDate, relTime, mrr, totalMrr,
  type Client, type PlanId, type InvoiceStatus, type ActivityEvent,
} from './data'

// ───────────────────────────── icons ─────────────────────────────
type IconProps = { className?: string }
const I = {
  grid: (p: IconProps) => <svg viewBox="0 0 24 24" fill="none" className={p.className}><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>,
  activity: (p: IconProps) => <svg viewBox="0 0 24 24" fill="none" className={p.className}><path d="M3 12h4l3 7 4-14 3 7h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  card: (p: IconProps) => <svg viewBox="0 0 24 24" fill="none" className={p.className}><rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.6" /><path d="M3 9.5h18" stroke="currentColor" strokeWidth="1.6" /></svg>,
  gear: (p: IconProps) => <svg viewBox="0 0 24 24" fill="none" className={p.className}><circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.6" /><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5 5l2.1 2.1M16.9 16.9 19 19M19 5l-2.1 2.1M7.1 16.9 5 19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>,
  users: (p: IconProps) => <svg viewBox="0 0 24 24" fill="none" className={p.className}><circle cx="9" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.6" /><path d="M3.5 19a5.5 5.5 0 0 1 11 0M16 5.2a3.2 3.2 0 0 1 0 6M16.5 19a5.5 5.5 0 0 0-2.2-4.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>,
  logout: (p: IconProps) => <svg viewBox="0 0 24 24" fill="none" className={p.className}><path d="M15 12H4m0 0 3.5-3.5M4 12l3.5 3.5M14 6V5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2v-1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  shield: (p: IconProps) => <svg viewBox="0 0 24 24" fill="none" className={p.className}><path d="M12 3 5 6v5c0 4.2 2.9 8 7 9 4.1-1 7-4.8 7-9V6l-7-3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="m9 12 2 2 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  bolt: (p: IconProps) => <svg viewBox="0 0 24 24" fill="none" className={p.className}><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>,
  download: (p: IconProps) => <svg viewBox="0 0 24 24" fill="none" className={p.className}><path d="M12 3v12m0 0 4-4m-4 4-4-4M5 19h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  check: (p: IconProps) => <svg viewBox="0 0 24 24" fill="none" className={p.className}><path d="m5 12 4.5 4.5L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  plus: (p: IconProps) => <svg viewBox="0 0 24 24" fill="none" className={p.className}><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>,
  lock: (p: IconProps) => <svg viewBox="0 0 24 24" fill="none" className={p.className}><rect x="5" y="10" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.6" /><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="1.6" /></svg>,
  arrow: (p: IconProps) => <svg viewBox="0 0 24 24" fill="none" className={p.className}><path d="M5 12h14m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>,
}

// ───────────────────────────── primitives ─────────────────────────────
function Pill({ tone, children }: { tone: 'lime' | 'ice' | 'amber' | 'rose' | 'muted'; children: any }) {
  const map: Record<string, string> = {
    lime: 'bg-lime-dark text-lime border-lime/25',
    ice: 'bg-ice-soft text-ice border-ice/25',
    amber: 'bg-amberx-soft text-amberx border-amberx/25',
    rose: 'bg-rose-soft text-rose border-rose/25',
    muted: 'bg-base-high text-fog-muted border-base-line',
  }
  return <span className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${map[tone]}`}>{children}</span>
}
const statusPill = (s: Client['status']) => {
  const m = { active: ['lime', 'Active'], trialing: ['ice', 'Trial'], past_due: ['rose', 'Past due'], canceled: ['muted', 'Canceled'] } as const
  const [tone, label] = m[s]
  return <Pill tone={tone as any}>{label}</Pill>
}
const invoicePill = (s: InvoiceStatus) => {
  const m = { paid: ['lime', 'Paid'], open: ['ice', 'Open'], past_due: ['rose', 'Past due'] } as const
  const [tone, label] = m[s]
  return <Pill tone={tone as any}>{label}</Pill>
}

function Card({ children, className = '' }: { children: any; className?: string }) {
  return <div className={`rounded-xl border border-base-line bg-base-raised ${className}`}>{children}</div>
}

function Stat({ label, value, foot, accent }: { label: string; value: string; foot?: string; accent?: 'lime' | 'rose' | 'ice' }) {
  const ac = accent === 'rose' ? 'text-rose' : accent === 'ice' ? 'text-ice' : 'text-lime'
  return (
    <Card className="p-5">
      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-fog-soft">{label}</div>
      <div className={`font-display tnum mt-2.5 text-[2rem] leading-none text-fog`} style={{ fontWeight: 700 }}>{value}</div>
      {foot && <div className={`mt-2 text-xs ${accent === 'rose' ? 'text-rose' : 'text-fog-muted'}`}>{foot}</div>}
      <div className={`mt-3 h-0.5 w-8 rounded-full ${accent === 'rose' ? 'bg-rose' : accent === 'ice' ? 'bg-ice' : 'bg-lime'}`} />
    </Card>
  )
}

const kindIcon = (k: ActivityEvent['kind']) => {
  const c = 'h-4 w-4'
  if (k === 'login') return <I.logout className={c} />
  if (k === 'work_order') return <I.bolt className={c} />
  if (k === 'invoice') return <I.card className={c} />
  if (k === 'team') return <I.users className={c} />
  if (k === 'export') return <I.download className={c} />
  return <I.gear className={c} />
}

// Dark area chart — lime line on near-black, faint grid.
function UsageChart({ data }: { data: { month: string; workOrders: number }[] }) {
  const W = 720, H = 230, pad = { l: 8, r: 8, t: 18, b: 28 }
  const max = Math.max(...data.map((d) => d.workOrders)) * 1.15
  const min = Math.min(...data.map((d) => d.workOrders)) * 0.7
  const x = (i: number) => pad.l + (i * (W - pad.l - pad.r)) / (data.length - 1)
  const y = (v: number) => pad.t + (1 - (v - min) / (max - min)) * (H - pad.t - pad.b)
  const pts = data.map((d, i) => [x(i), y(d.workOrders)] as const)
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')
  const area = `${line} L${x(data.length - 1).toFixed(1)},${H - pad.b} L${pad.l},${H - pad.b} Z`
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" preserveAspectRatio="none" role="img" aria-label="Work orders, trailing twelve months">
      <defs>
        <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#CDF24E" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#CDF24E" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.33, 0.66].map((g) => (
        <line key={g} x1={pad.l} x2={W - pad.r} y1={pad.t + g * (H - pad.t - pad.b)} y2={pad.t + g * (H - pad.t - pad.b)} stroke="#23262E" strokeWidth="1" />
      ))}
      <path d={area} fill="url(#fill)" />
      <path d={line} fill="none" stroke="#CDF24E" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      {pts.map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r={i === pts.length - 1 ? 4.5 : 0} fill="#CDF24E" stroke="#0A0B0D" strokeWidth="2.5" />
      ))}
      {data.map((d, i) => (
        <text key={i} x={x(i)} y={H - 9} textAnchor="middle" className="fill-fog-faint" style={{ fontSize: 11, fontFamily: 'JetBrains Mono, monospace' }}>{d.month}</text>
      ))}
    </svg>
  )
}

const initials = (s: string) => s.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()

// ───────────────────────────── login ─────────────────────────────
function Login({ onClient, onAdmin }: { onClient: (c: Client) => void; onAdmin: () => void }) {
  const [email, setEmail] = useState('maya@riversidepg.com')
  const [pw, setPw] = useState('demo1234')
  const matched = CLIENTS.find((c) => c.contactEmail.toLowerCase() === email.trim().toLowerCase())
  return (
    <div className="min-h-screen grid lg:grid-cols-[1.1fr_1fr]">
      {/* dark capability panel + social proof (tech-saas conventions) */}
      <div className="grid-bg relative hidden overflow-hidden border-r border-base-line bg-base px-12 py-12 lg:flex lg:flex-col lg:justify-between">
        <div className="pointer-events-none absolute -right-32 -top-24 h-[30rem] w-[30rem] rounded-full bg-lime/10 blur-[120px]" />
        <div className="relative flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-lime text-base"><I.bolt className="h-5 w-5" /></span>
          <span className="font-display text-lg font-bold tracking-tight">Circuit</span>
        </div>
        <div className="relative max-w-lg">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-base-line bg-base-raised px-3 py-1 font-mono text-[11px] text-fog-muted">
            <span className="live-dot h-1.5 w-1.5 rounded-full bg-lime" /> SOC 2 · scoped per client
          </div>
          <h1 className="font-display text-[3rem] font-bold leading-[1.04] tracking-tight text-fog">
            One portal for every<br />client you serve.
          </h1>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-fog-muted">
            Per-client access, live usage, and Stripe billing — in a dashboard your clients actually want to open. Interactive demo, sample data.
          </p>
          <div className="mt-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog-faint">Trusted by service teams</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 font-display text-sm font-semibold text-fog-soft">
              <span>Riverside</span><span>Summit</span><span>Pioneer</span><span>Oakwood</span><span>Beacon</span>
            </div>
          </div>
        </div>
        <div className="relative font-mono text-[11px] uppercase tracking-widest text-fog-faint">Demo build · no real charges</div>
      </div>

      {/* form */}
      <div className="flex items-center justify-center bg-base px-6 py-12">
        <div className="w-full max-w-sm">
          <div className="mb-9 flex items-center gap-2.5 lg:hidden">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-lime text-base"><I.bolt className="h-5 w-5" /></span>
            <span className="font-display text-lg font-bold">Circuit</span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-fog">Sign in</h2>
          <p className="mt-1.5 text-sm text-fog-muted">Welcome back. Pick a demo identity.</p>

          <form className="mt-7 space-y-4" onSubmit={(e) => { e.preventDefault(); onClient(matched || CLIENTS[0]) }}>
            <label className="block">
              <span className="font-mono text-[11px] uppercase tracking-wider text-fog-muted">Email</span>
              <input value={email} onChange={(e) => setEmail(e.target.value)} type="email"
                className="mt-1.5 w-full rounded-lg border border-base-line bg-base-raised px-3.5 py-3 text-sm text-fog outline-none transition focus:border-lime/60 focus:ring-2 focus:ring-lime/15" />
            </label>
            <label className="block">
              <span className="font-mono text-[11px] uppercase tracking-wider text-fog-muted">Password</span>
              <input value={pw} onChange={(e) => setPw(e.target.value)} type="password"
                className="mt-1.5 w-full rounded-lg border border-base-line bg-base-raised px-3.5 py-3 text-sm text-fog outline-none transition focus:border-lime/60 focus:ring-2 focus:ring-lime/15" />
            </label>
            <button type="submit" className="group flex w-full items-center justify-center gap-2 rounded-lg bg-lime py-3 text-sm font-bold text-base shadow-glow transition hover:bg-lime-deep">
              Get started <I.arrow className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </button>
          </form>

          <div className="my-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-widest text-fog-faint"><span className="h-px flex-1 bg-base-line" /> or jump in <span className="h-px flex-1 bg-base-line" /></div>

          <div className="space-y-2">
            {CLIENTS.slice(0, 3).map((c) => (
              <button key={c.id} onClick={() => onClient(c)}
                className="flex w-full items-center justify-between rounded-lg border border-base-line bg-base-raised px-3.5 py-2.5 text-left transition hover:border-lime/40 hover:bg-base-hover">
                <span className="flex items-center gap-3">
                  <span className="grid h-8 w-8 place-items-center rounded-md bg-base-high font-display text-xs font-bold text-lime">{initials(c.company)}</span>
                  <span><span className="block text-sm font-semibold text-fog">{c.company}</span><span className="block font-mono text-[11px] text-fog-soft">{c.contactEmail}</span></span>
                </span>
                {statusPill(c.status)}
              </button>
            ))}
            <button onClick={onAdmin}
              className="mt-1 flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-lime/30 px-3.5 py-2.5 text-sm font-semibold text-lime transition hover:bg-lime-dark">
              <I.shield className="h-4 w-4" /> Enter as Admin
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ───────────────────────────── shell + views ─────────────────────────────
type View = 'overview' | 'activity' | 'billing' | 'settings' | 'admin'

function NavItem({ icon, label, active, onClick }: { icon: any; label: string; active: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick}
      className={`group relative flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition ${active ? 'bg-base-high text-lime' : 'text-fog-muted hover:bg-base-hover hover:text-fog'}`}>
      <span className={`absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-r-full bg-lime transition ${active ? 'opacity-100' : 'opacity-0'}`} />
      <span className="h-5 w-5">{icon}</span>{label}
    </button>
  )
}

function Overview({ c }: { c: Client }) {
  const plan = PLANS[c.plan]
  const trend = Math.round(((c.workOrdersThisMonth - c.workOrdersLastMonth) / c.workOrdersLastMonth) * 100)
  const storagePct = Math.round((c.storageGb / c.storageCapGb) * 100)
  const renew = c.status === 'trialing' ? 'Trial ends Jun 24' : 'Renews Jul 1'
  return (
    <div className="space-y-6">
      <div className="stagger grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Work orders · MTD" value={c.workOrdersThisMonth.toLocaleString()} foot={`${trend >= 0 ? '↑' : '↓'} ${Math.abs(trend)}% vs last month`} accent={trend >= 0 ? 'lime' : 'rose'} />
        <Stat label="Team in use" value={`${c.seatsUsed}/${plan.seats}`} foot={`${plan.name} plan`} accent="ice" />
        <Stat label="Storage" value={`${c.storageGb}GB`} foot={`${storagePct}% of ${c.storageCapGb} GB`} accent="lime" />
        <Stat label="Plan" value={`${money(plan.priceMonthly)}`} foot={`per month · ${renew}`} accent="lime" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="p-6 lg:col-span-2">
          <div className="flex items-end justify-between">
            <div>
              <h3 className="font-display text-lg font-semibold text-fog">Work orders processed</h3>
              <p className="font-mono text-[11px] uppercase tracking-wider text-fog-soft">Trailing 12 months</p>
            </div>
            <span className="font-display tnum text-2xl font-bold text-lime">{c.usage.reduce((s, d) => s + d.workOrders, 0).toLocaleString()}</span>
          </div>
          <div className="mt-5"><UsageChart data={c.usage} /></div>
        </Card>

        <Card className="p-6">
          <h3 className="font-display text-lg font-semibold text-fog">Storage</h3>
          <p className="font-mono text-[11px] uppercase tracking-wider text-fog-soft">{c.storageGb} / {c.storageCapGb} GB</p>
          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-base-high">
            <div className="h-full rounded-full bg-lime" style={{ width: `${storagePct}%` }} />
          </div>
          <div className="mt-6 space-y-4">
            {[['Documents', 0.46], ['Photos & media', 0.34], ['Exports', 0.2]].map(([k, f]) => (
              <div key={k as string}>
                <div className="flex justify-between text-[13px]"><span className="text-fog-muted">{k}</span><span className="font-mono text-fog">{(c.storageGb * (f as number)).toFixed(1)} GB</span></div>
                <div className="mt-1.5 h-1.5 w-full rounded-full bg-base-high"><div className="h-full rounded-full bg-lime/50" style={{ width: `${(f as number) * 100}%` }} /></div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-semibold text-fog">Recent activity</h3>
          <span className="font-mono text-[11px] uppercase tracking-wider text-fog-soft">Scoped to you</span>
        </div>
        <ul className="mt-4 divide-y divide-base-line">
          {c.activity.slice(0, 5).map((e) => (
            <li key={e.id} className="flex items-center gap-4 py-3.5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-base-high text-lime">{kindIcon(e.kind)}</span>
              <span className="flex-1 text-sm text-fog">{e.text}</span>
              <span className="font-mono text-[11px] text-fog-soft">{relTime(e.ts)}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}

function Activity({ c }: { c: Client }) {
  return (
    <Card className="p-6">
      <h3 className="font-display text-lg font-semibold text-fog">Account activity</h3>
      <p className="font-mono text-[11px] uppercase tracking-wider text-fog-soft">Every event scoped to {c.company}</p>
      <ul className="mt-4 divide-y divide-base-line">
        {c.activity.map((e) => (
          <li key={e.id} className="flex items-center gap-4 py-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-base-high text-lime">{kindIcon(e.kind)}</span>
            <span className="flex-1"><span className="text-sm text-fog">{e.text}</span><span className="block font-mono text-[11px] text-fog-soft">{e.actor}</span></span>
            <span className="font-mono text-[11px] text-fog-soft">{shortDate(e.ts)} · {relTime(e.ts)}</span>
          </li>
        ))}
      </ul>
    </Card>
  )
}

function Billing({ c }: { c: Client }) {
  const plan = PLANS[c.plan]
  const pm = c.payment
  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="p-6 lg:col-span-2">
          <div className="flex items-start justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-fog-soft">Current plan</p>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="font-display text-3xl font-bold text-fog">{plan.name}</span>
                <span className="font-mono text-fog-muted">{money(plan.priceMonthly)}/mo</span>
              </div>
              <p className="mt-1 text-sm text-fog-muted">{plan.blurb}</p>
            </div>
            {statusPill(c.status)}
          </div>
          <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {plan.features.map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-fog"><I.check className="h-4 w-4 text-lime" /> {f}</li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            <button className="flex items-center gap-2 rounded-lg bg-lime px-4 py-2.5 text-sm font-bold text-base hover:bg-lime-deep">Upgrade plan <I.arrow className="h-4 w-4" /></button>
            <button className="rounded-lg border border-base-line px-4 py-2.5 text-sm font-semibold text-fog hover:bg-base-hover">Manage subscription</button>
          </div>
        </Card>

        <Card className="p-6">
          <p className="font-mono text-[11px] uppercase tracking-wider text-fog-soft">Payment method</p>
          <div className="mt-3 overflow-hidden rounded-xl border border-base-line bg-gradient-to-br from-base-high to-base p-5">
            <div className="flex items-center justify-between">
              <span className="font-display font-semibold text-fog">{pm.brand}</span>
              <I.card className="h-6 w-6 text-lime" />
            </div>
            <div className="mt-7 font-mono text-lg tracking-[0.2em] text-fog">•••• {pm.last4}</div>
            <div className="mt-3 flex justify-between font-mono text-[11px] uppercase tracking-wider text-fog-soft">
              <span>{pm.name}</span><span>{String(pm.expMonth).padStart(2, '0')}/{String(pm.expYear).slice(2)}</span>
            </div>
          </div>
          <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-base-line py-2.5 text-sm font-semibold text-fog hover:bg-base-hover">
            <I.lock className="h-4 w-4" /> Update card · Stripe
          </button>
          <p className="mt-2 text-center text-[11px] text-fog-soft">Vaulted by Stripe — never touches our servers.</p>
        </Card>
      </div>

      <Card className="overflow-hidden">
        <div className="flex items-center justify-between p-6 pb-3">
          <h3 className="font-display text-lg font-semibold text-fog">Invoice history</h3>
          <button className="flex items-center gap-1.5 text-sm font-semibold text-lime hover:text-lime-deep"><I.download className="h-4 w-4" /> Export all</button>
        </div>
        <div className="scroll-soft overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-y border-base-line bg-base-high/50 text-left font-mono text-[10px] uppercase tracking-wider text-fog-soft">
                <th className="px-6 py-2.5 font-semibold">Invoice</th>
                <th className="px-6 py-2.5 font-semibold">Date</th>
                <th className="px-6 py-2.5 font-semibold">Period</th>
                <th className="px-6 py-2.5 font-semibold">Amount</th>
                <th className="px-6 py-2.5 font-semibold">Status</th>
                <th className="px-6 py-2.5"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-base-line">
              {c.invoices.map((iv) => (
                <tr key={iv.id} className="transition hover:bg-base-hover">
                  <td className="px-6 py-3.5 font-mono font-medium text-fog">{iv.number}</td>
                  <td className="px-6 py-3.5 text-fog-muted">{shortDate(iv.date)}</td>
                  <td className="px-6 py-3.5 text-fog-muted">{iv.period}</td>
                  <td className="px-6 py-3.5 font-mono font-medium text-fog">{money(iv.amount)}</td>
                  <td className="px-6 py-3.5">{invoicePill(iv.status)}</td>
                  <td className="px-6 py-3.5 text-right"><button className="text-lime hover:text-lime-deep"><I.download className="h-4 w-4" /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}

function Settings({ c }: { c: Client }) {
  const [name, setName] = useState(c.contactName)
  const [email, setEmail] = useState(c.contactEmail)
  const [saved, setSaved] = useState(false)
  const [notif, setNotif] = useState({ invoices: true, activity: true, product: false })
  const Toggle = ({ on, onClick }: { on: boolean; onClick: () => void }) => (
    <button onClick={onClick} className={`relative h-6 w-11 rounded-full transition ${on ? 'bg-lime' : 'bg-base-high'}`}>
      <span className={`absolute top-0.5 h-5 w-5 rounded-full transition ${on ? 'left-[22px] bg-base' : 'left-0.5 bg-fog-soft'}`} />
    </button>
  )
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="p-6">
        <h3 className="font-display text-lg font-semibold text-fog">Profile</h3>
        <p className="font-mono text-[11px] uppercase tracking-wider text-fog-soft">Your account details</p>
        <form className="mt-4 space-y-4" onSubmit={(e) => { e.preventDefault(); setSaved(true); setTimeout(() => setSaved(false), 2000) }}>
          <label className="block"><span className="font-mono text-[11px] uppercase tracking-wider text-fog-muted">Full name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} className="mt-1.5 w-full rounded-lg border border-base-line bg-base-raised px-3.5 py-3 text-sm text-fog outline-none focus:border-lime/60 focus:ring-2 focus:ring-lime/15" /></label>
          <label className="block"><span className="font-mono text-[11px] uppercase tracking-wider text-fog-muted">Email</span>
            <input value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1.5 w-full rounded-lg border border-base-line bg-base-raised px-3.5 py-3 text-sm text-fog outline-none focus:border-lime/60 focus:ring-2 focus:ring-lime/15" /></label>
          <label className="block"><span className="font-mono text-[11px] uppercase tracking-wider text-fog-muted">Company</span>
            <input defaultValue={c.company} disabled className="mt-1.5 w-full rounded-lg border border-base-line bg-base-high px-3.5 py-3 text-sm text-fog-soft" /></label>
          <div className="flex items-center gap-3">
            <button type="submit" className="rounded-lg bg-lime px-4 py-2.5 text-sm font-bold text-base hover:bg-lime-deep">Save changes</button>
            {saved && <span className="flex items-center gap-1 text-sm font-semibold text-lime"><I.check className="h-4 w-4" /> Saved</span>}
          </div>
        </form>
      </Card>

      <Card className="p-6">
        <h3 className="font-display text-lg font-semibold text-fog">Notifications</h3>
        <p className="font-mono text-[11px] uppercase tracking-wider text-fog-soft">What we email you about</p>
        <div className="mt-4 divide-y divide-base-line">
          {([['invoices', 'Billing & invoices'], ['activity', 'Account activity'], ['product', 'Product updates']] as const).map(([k, label]) => (
            <div key={k} className="flex items-center justify-between py-3.5">
              <span className="text-sm text-fog">{label}</span>
              <Toggle on={notif[k]} onClick={() => setNotif({ ...notif, [k]: !notif[k] })} />
            </div>
          ))}
        </div>
        <div className="mt-5 rounded-lg border border-base-line bg-base-high/40 p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-fog"><I.lock className="h-4 w-4 text-fog-muted" /> Security</div>
          <p className="mt-1 text-xs text-fog-muted">Two-factor authentication is <span className="font-semibold text-lime">on</span>. Sessions are scoped per client.</p>
        </div>
      </Card>
    </div>
  )
}

function Admin({ clients, onAdd, onOpen }: { clients: Client[]; onAdd: (c: Client) => void; onOpen: (c: Client) => void }) {
  const [showModal, setShowModal] = useState(false)
  const active = clients.filter((c) => c.status !== 'canceled').length
  const pastDue = clients.filter((c) => c.status === 'past_due').length
  return (
    <div className="space-y-6">
      <div className="stagger grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Recurring revenue" value={money(totalMrr(clients))} foot="across all clients" accent="lime" />
        <Stat label="Active clients" value={String(active)} foot={`${clients.length} total`} accent="ice" />
        <Stat label="Past due" value={String(pastDue)} foot="needs attention" accent="rose" />
        <Stat label="Seats in use" value={String(clients.reduce((s, c) => s + c.seatsUsed, 0))} foot="all accounts" accent="lime" />
      </div>

      <Card className="overflow-hidden">
        <div className="flex items-center justify-between p-6 pb-3">
          <div><h3 className="font-display text-lg font-semibold text-fog">Clients</h3><p className="font-mono text-[11px] uppercase tracking-wider text-fog-soft">Manage every account</p></div>
          <button onClick={() => setShowModal(true)} className="flex items-center gap-1.5 rounded-lg bg-lime px-4 py-2.5 text-sm font-bold text-base hover:bg-lime-deep"><I.plus className="h-4 w-4" /> Add client</button>
        </div>
        <div className="scroll-soft overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-y border-base-line bg-base-high/50 text-left font-mono text-[10px] uppercase tracking-wider text-fog-soft">
                <th className="px-6 py-2.5 font-semibold">Client</th>
                <th className="px-6 py-2.5 font-semibold">Plan</th>
                <th className="px-6 py-2.5 font-semibold">MRR</th>
                <th className="px-6 py-2.5 font-semibold">Seats</th>
                <th className="px-6 py-2.5 font-semibold">Joined</th>
                <th className="px-6 py-2.5 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-base-line">
              {clients.map((c) => (
                <tr key={c.id} onClick={() => onOpen(c)} className="cursor-pointer transition hover:bg-base-hover">
                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-3">
                      <span className="grid h-9 w-9 place-items-center rounded-md bg-base-high font-display text-xs font-bold text-lime">{initials(c.company)}</span>
                      <span><span className="font-semibold text-fog">{c.company}</span><span className="block font-mono text-[11px] text-fog-soft">{c.contactEmail}</span></span>
                    </div>
                  </td>
                  <td className="px-6 py-3.5 text-fog">{PLANS[c.plan].name}</td>
                  <td className="px-6 py-3.5 font-mono font-medium text-fog">{money(mrr(c))}</td>
                  <td className="px-6 py-3.5 font-mono text-fog-muted">{c.seatsUsed}/{PLANS[c.plan].seats}</td>
                  <td className="px-6 py-3.5 text-fog-muted">{shortDate(c.joinedAt)}</td>
                  <td className="px-6 py-3.5">{statusPill(c.status)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {showModal && <AddClientModal onClose={() => setShowModal(false)} onAdd={(c) => { onAdd(c); setShowModal(false) }} />}
    </div>
  )
}

function AddClientModal({ onClose, onAdd }: { onClose: () => void; onAdd: (c: Client) => void }) {
  const [company, setCompany] = useState('')
  const [contactName, setContactName] = useState('')
  const [contactEmail, setContactEmail] = useState('')
  const [plan, setPlan] = useState<PlanId>('growth')
  const valid = company.trim() && contactEmail.trim()
  function submit(e: any) {
    e.preventDefault()
    const c: Client = {
      id: 'cl_' + Math.abs(company.length * 7919 + contactEmail.length),
      company, contactName: contactName || 'New contact', contactEmail,
      plan, status: 'trialing', seatsUsed: 1, joinedAt: '2026-06-23',
      usage: CLIENTS[2].usage, invoices: [], activity: CLIENTS[2].activity.slice(0, 2),
      payment: { brand: 'Visa', last4: '0000', expMonth: 1, expYear: 2028, name: contactName || company },
      workOrdersThisMonth: 0, workOrdersLastMonth: 0, storageGb: 0, storageCapGb: PLANS[plan].seats * 3,
    }
    onAdd(c)
  }
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4" onClick={onClose}>
      <div className="w-full max-w-md rounded-xl border border-base-line bg-base-raised p-6 shadow-panel" onClick={(e) => e.stopPropagation()}>
        <h3 className="font-display text-xl font-bold text-fog">Add a client</h3>
        <p className="font-mono text-[11px] uppercase tracking-wider text-fog-soft">Scoped login · starts on trial</p>
        <form className="mt-4 space-y-3" onSubmit={submit}>
          <label className="block"><span className="font-mono text-[11px] uppercase tracking-wider text-fog-muted">Company *</span>
            <input value={company} onChange={(e) => setCompany(e.target.value)} className="mt-1.5 w-full rounded-lg border border-base-line bg-base px-3.5 py-3 text-sm text-fog outline-none focus:border-lime/60 focus:ring-2 focus:ring-lime/15" placeholder="Acme Services" /></label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block"><span className="font-mono text-[11px] uppercase tracking-wider text-fog-muted">Contact</span>
              <input value={contactName} onChange={(e) => setContactName(e.target.value)} className="mt-1.5 w-full rounded-lg border border-base-line bg-base px-3.5 py-3 text-sm text-fog outline-none focus:border-lime/60 focus:ring-2 focus:ring-lime/15" placeholder="Jane Doe" /></label>
            <label className="block"><span className="font-mono text-[11px] uppercase tracking-wider text-fog-muted">Email *</span>
              <input value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} type="email" className="mt-1.5 w-full rounded-lg border border-base-line bg-base px-3.5 py-3 text-sm text-fog outline-none focus:border-lime/60 focus:ring-2 focus:ring-lime/15" placeholder="jane@acme.com" /></label>
          </div>
          <div><span className="font-mono text-[11px] uppercase tracking-wider text-fog-muted">Plan</span>
            <div className="mt-1.5 grid grid-cols-3 gap-2">
              {(Object.keys(PLANS) as PlanId[]).map((p) => (
                <button type="button" key={p} onClick={() => setPlan(p)}
                  className={`rounded-lg border px-2 py-2.5 text-center text-sm transition ${plan === p ? 'border-lime/60 bg-lime-dark font-semibold text-lime' : 'border-base-line text-fog-muted hover:bg-base-hover'}`}>
                  {PLANS[p].name}<span className="block font-mono text-[11px]">{money(PLANS[p].priceMonthly)}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="mt-2 flex justify-end gap-2">
            <button type="button" onClick={onClose} className="rounded-lg border border-base-line px-4 py-2.5 text-sm font-semibold text-fog hover:bg-base-hover">Cancel</button>
            <button type="submit" disabled={!valid} className="rounded-lg bg-lime px-4 py-2.5 text-sm font-bold text-base hover:bg-lime-deep disabled:opacity-40">Create client</button>
          </div>
        </form>
      </div>
    </div>
  )
}

type Session = { role: 'client'; client: Client } | { role: 'admin' } | null

export default function App() {
  const [session, setSession] = useState<Session>(null)
  const [view, setView] = useState<View>('overview')
  const [clients, setClients] = useState<Client[]>(CLIENTS)
  const [activeClient, setActiveClient] = useState<Client>(CLIENTS[0])

  if (!session) {
    return <Login onClient={(c) => { setSession({ role: 'client', client: c }); setActiveClient(c); setView('overview') }}
      onAdmin={() => { setSession({ role: 'admin' }); setView('admin') }} />
  }

  const isAdmin = session.role === 'admin'
  const c = isAdmin ? activeClient : session.client

  const nav: { id: View; label: string; icon: any }[] = isAdmin
    ? [{ id: 'admin', label: 'All clients', icon: <I.users /> }, { id: 'overview', label: 'Client view', icon: <I.grid /> }, { id: 'billing', label: 'Billing', icon: <I.card /> }]
    : [{ id: 'overview', label: 'Overview', icon: <I.grid /> }, { id: 'activity', label: 'Activity', icon: <I.activity /> }, { id: 'billing', label: 'Billing', icon: <I.card /> }, { id: 'settings', label: 'Settings', icon: <I.gear /> }]

  const title = view === 'admin' ? 'All clients' : ({ overview: 'Overview', activity: 'Activity', billing: 'Billing', settings: 'Settings', admin: 'Admin' } as Record<View, string>)[view]

  return (
    <div className="min-h-screen bg-base text-fog">
      <div className="mx-auto flex max-w-content">
        <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r border-base-line bg-base px-4 py-5 md:flex">
          <div className="flex items-center gap-2.5 px-2 py-1">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-lime text-base"><I.bolt className="h-5 w-5" /></span>
            <span className="font-display text-lg font-bold tracking-tight text-fog">Circuit</span>
          </div>
          <nav className="mt-8 space-y-1">
            {nav.map((n) => <NavItem key={n.id} icon={n.icon} label={n.label} active={view === n.id} onClick={() => setView(n.id)} />)}
          </nav>
          {isAdmin && (
            <div className="mt-6 rounded-lg border border-base-line bg-base-high/40 p-3">
              <p className="font-mono text-[10px] uppercase tracking-wider text-fog-soft">Viewing as</p>
              <select value={activeClient.id} onChange={(e) => setActiveClient(clients.find((x) => x.id === e.target.value) || clients[0])}
                className="mt-1.5 w-full rounded-md border border-base-line bg-base px-2 py-1.5 text-sm text-fog">
                {clients.map((x) => <option key={x.id} value={x.id}>{x.company}</option>)}
              </select>
              <p className="mt-1.5 text-[11px] text-fog-soft">Impersonate a scoped client view.</p>
            </div>
          )}
          <div className="mt-auto">
            <div className="flex items-center gap-3 rounded-lg p-2">
              <span className="grid h-9 w-9 place-items-center rounded-md bg-base-high font-display text-xs font-bold text-lime">{isAdmin ? 'JA' : initials(c.contactName)}</span>
              <span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold text-fog">{isAdmin ? ADMIN_USER.name : c.contactName}</span>
                <span className="block truncate font-mono text-[11px] text-fog-soft">{isAdmin ? ADMIN_USER.role : c.company}</span></span>
            </div>
            <button onClick={() => { setSession(null); setView('overview') }} className="mt-1 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-fog-muted hover:bg-base-hover hover:text-fog">
              <I.logout className="h-5 w-5" /> Sign out
            </button>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <header className="sticky top-0 z-30 flex items-center justify-between border-b border-base-line bg-base/85 px-6 py-4 backdrop-blur">
            <div>
              <h1 className="font-display text-xl font-bold tracking-tight text-fog">{title}</h1>
              <p className="font-mono text-[11px] uppercase tracking-wider text-fog-soft">{isAdmin ? ADMIN_USER.email : `${c.company} · ${c.contactEmail}`}</p>
            </div>
            <div className="flex items-center gap-2">
              {isAdmin ? <Pill tone="lime"><I.shield className="h-3.5 w-3.5" /> Admin</Pill> : statusPill(c.status)}
              <button onClick={() => { setSession(null); setView('overview') }} className="rounded-lg border border-base-line p-2 text-fog-muted md:hidden"><I.logout className="h-4 w-4" /></button>
            </div>
          </header>

          <div className="scroll-soft flex gap-1 overflow-x-auto border-b border-base-line px-4 py-2 md:hidden">
            {nav.map((n) => (
              <button key={n.id} onClick={() => setView(n.id)} className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-semibold ${view === n.id ? 'bg-base-high text-lime' : 'text-fog-muted'}`}>{n.label}</button>
            ))}
          </div>

          <div className="p-6">
            {view === 'overview' && <Overview c={c} />}
            {view === 'activity' && <Activity c={c} />}
            {view === 'billing' && <Billing c={c} />}
            {view === 'settings' && <Settings c={c} />}
            {view === 'admin' && <Admin clients={clients} onAdd={(nc) => setClients([nc, ...clients])} onOpen={(oc) => { setActiveClient(oc); setView('overview') }} />}
          </div>
        </main>
      </div>
    </div>
  )
}
