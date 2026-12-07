import { Alert, Bell, Card, Clock, Trend, Users } from '../icons'

const attendance = [42, 58, 51, 66, 72, 48, 30, 55, 63, 70, 78, 61, 40, 68]
const peak = [1, 3, 5, 2, 1, 1, 2, 4, 5, 4, 2, 1]

export function OwnerAnalytics({ dense = false }: { dense?: boolean }) {
  const max = Math.max(...attendance)
  return (
    <div className="flex text-ink">
      {!dense && (
        <aside className="hidden w-40 shrink-0 flex-col gap-1 border-r border-ink/6 bg-mist/60 p-3 md:flex">
          <p className="mb-2 px-2 font-mono text-[9px] tracking-widest text-slate uppercase">Ironworks</p>
          {['Overview', 'Attendance', 'Members', 'Payments', 'GST', 'Community', 'Rewards'].map((t, i) => (
            <span
              key={t}
              className={`rounded-lg px-2 py-1.5 text-[11px] font-medium ${i === 0 ? 'bg-white text-ink shadow-sm ring-1 ring-ink/6' : 'text-slate'}`}
            >
              {t}
            </span>
          ))}
        </aside>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-3 p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-display text-[15px] font-bold tracking-tight">Gym overview</p>
            <p className="text-[10px] text-slate">Sample data · last 14 days</p>
          </div>
          <span className="rounded-full bg-mist px-2.5 py-1 text-[10px] font-medium text-slate ring-1 ring-ink/6">This week</span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[
            { icon: Users, label: 'Active members', value: '312', delta: '+8' },
            { icon: Trend, label: 'Retention', value: '86%', delta: '+3%' },
            { icon: Card, label: 'Renewals due', value: '17', delta: '7 days' },
          ].map(({ icon: I, label, value, delta }) => (
            <div key={label} className="rounded-xl bg-white p-2.5 ring-1 ring-ink/6">
              <I width={14} height={14} className="text-electric" />
              <p className="mt-1.5 font-display text-[17px] leading-none font-bold">{value}</p>
              <p className="mt-1 truncate text-[9px] text-slate">{label}</p>
              <p className="text-[9px] font-semibold text-violet">{delta}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-2 sm:grid-cols-[1.6fr_1fr]">
          <div className="rounded-xl bg-white p-3 ring-1 ring-ink/6">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-semibold">Daily check-ins</p>
              <span className="font-mono text-[9px] text-slate">QR</span>
            </div>
            <div className="mt-3 flex h-20 items-end gap-1">
              {attendance.map((v, i) => (
                <span
                  key={i}
                  className={`flex-1 rounded-t-[3px] ${i === attendance.length - 4 ? 'bg-gradient-to-t from-electric to-violet' : 'bg-electric/20'}`}
                  style={{ height: `${(v / max) * 100}%` }}
                />
              ))}
            </div>
            <p className="mt-2 flex items-center gap-1 text-[9px] text-slate">
              <Clock width={11} height={11} /> Peak hours
            </p>
            <div className="mt-1 flex gap-0.5">
              {peak.map((p, i) => (
                <span key={i} className="h-2.5 flex-1 rounded-[2px] bg-violet" style={{ opacity: 0.12 + p * 0.17 }} />
              ))}
            </div>
            <div className="mt-1 flex justify-between font-mono text-[8px] text-slate">
              <span>6am</span>
              <span>12pm</span>
              <span>10pm</span>
            </div>
          </div>
          <div className="rounded-xl bg-ink p-3 text-white">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold">
              <Bell width={12} height={12} className="text-glow" /> Priority alerts
            </p>
            <ul className="mt-2 flex flex-col gap-1.5 text-[10px]">
              <li className="flex items-start gap-1.5 rounded-lg bg-white/6 p-1.5">
                <Alert width={12} height={12} className="mt-px shrink-0 text-[#FF8A4C]" />
                <span>9 members inactive for 14+ days</span>
              </li>
              <li className="flex items-start gap-1.5 rounded-lg bg-white/6 p-1.5">
                <Card width={12} height={12} className="mt-px shrink-0 text-glow" />
                <span>5 memberships expire this week</span>
              </li>
              <li className="flex items-start gap-1.5 rounded-lg bg-white/6 p-1.5">
                <Users width={12} height={12} className="mt-px shrink-0 text-violet" />
                <span>Challenge drove 24% more visits</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
