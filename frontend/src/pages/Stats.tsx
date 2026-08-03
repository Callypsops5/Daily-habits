import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import type { PageProps } from '../types'
import { fmt, getStreak, getBestStreak, getCompletionRate } from '../utils'

export default function StatsPage({ habits }: PageProps) {
  // Last 12 weeks of completion rate
  const weeklyData = Array.from({ length: 12 }, (_, i) => {
    const weekEnd = new Date()
    weekEnd.setDate(weekEnd.getDate() - i * 7)
    const weekStart = new Date(weekEnd)
    weekStart.setDate(weekStart.getDate() - 6)

    let done = 0, total = 0
    const cursor = new Date(weekStart)
    while (cursor <= weekEnd) {
      const key = fmt(cursor)
      habits.forEach(h => {
        total++
        if (h.completions[key]) done++
      })
      cursor.setDate(cursor.getDate() + 1)
    }

    const weekNum = 12 - i
    return { label: `S${weekNum}`, rate: total ? Math.round((done / total) * 100) : 0 }
  }).reverse()

  // Last 30 days daily total
  const dailyData = Array.from({ length: 30 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (29 - i))
    const key = fmt(d)
    const count = habits.filter(h => h.completions[key]).length
    return { label: d.getDate(), count }
  })

  const habitStats = habits
    .map(h => ({
      ...h,
      streak: getStreak(h.completions),
      best: getBestStreak(h.completions),
      rate30: getCompletionRate(h.completions, 30),
      rate7: getCompletionRate(h.completions, 7),
      total: Object.values(h.completions).filter(Boolean).length,
    }))
    .sort((a, b) => b.rate30 - a.rate30)

  const avgRate30 = habitStats.length
    ? Math.round(habitStats.reduce((a, h) => a + h.rate30, 0) / habitStats.length)
    : 0

  const totalCompletions = habitStats.reduce((a, h) => a + h.total, 0)
  const bestStreak = Math.max(...habitStats.map(h => h.best), 0)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl">Statistiques</h1>
        <p className="text-muted-foreground mt-1">Analyse ta progression dans le temps</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Taux global 30j', value: `${avgRate30}%`, sub: 'complétion moyenne' },
          { label: 'Total complétions', value: totalCompletions, sub: 'depuis le début' },
          { label: 'Meilleur streak', value: `${bestStreak}j`, sub: 'jours consécutifs' },
          { label: 'Habitudes', value: habits.length, sub: 'suivies' },
        ].map(s => (
          <div key={s.label} className="bg-card border border-border rounded-2xl p-5">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{s.label}</p>
            <p className="font-serif text-4xl mt-2 leading-none">{s.value}</p>
            <p className="text-xs text-muted-foreground mt-1.5">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Weekly bar chart */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <h2 className="font-medium mb-1">Taux de complétion hebdomadaire</h2>
        <p className="text-sm text-muted-foreground mb-6">12 dernières semaines</p>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={weeklyData} barSize={22} margin={{ left: -20, right: 4 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E6E6E0" vertical={false} />
            <XAxis dataKey="label" tick={{ fontSize: 12, fill: '#8C8C85' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: '#8C8C85' }} axisLine={false} tickLine={false} domain={[0, 100]} tickFormatter={v => `${v}%`} />
            <Tooltip
              contentStyle={{ borderRadius: 12, border: '1px solid #E6E6E0', fontSize: 13, fontFamily: 'Outfit' }}
              formatter={(v) => [`${v}%`, 'Taux']}
              cursor={{ fill: '#F3F3EF' }}
            />
            <Bar dataKey="rate" fill="#7C5CFC" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Daily line chart */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <h2 className="font-medium mb-1">Habitudes complètes par jour</h2>
        <p className="text-sm text-muted-foreground mb-6">30 derniers jours</p>
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={dailyData} margin={{ left: -20, right: 4 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E6E6E0" vertical={false} />
            <XAxis dataKey="label" tick={{ fontSize: 12, fill: '#8C8C85' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: '#8C8C85' }} axisLine={false} tickLine={false} allowDecimals={false} />
            <Tooltip
              contentStyle={{ borderRadius: 12, border: '1px solid #E6E6E0', fontSize: 13, fontFamily: 'Outfit' }}
              formatter={(v) => [v, 'Habitudes']}
              cursor={{ stroke: '#E6E6E0' }}
            />
            <Line
              type="monotone"
              dataKey="count"
              stroke="#7C5CFC"
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 5, fill: '#7C5CFC' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Per-habit breakdown */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <h2 className="font-medium mb-5">Par habitude — 30 jours</h2>
        <div className="space-y-5">
          {habitStats.map(h => (
            <div key={h.id} className="flex items-center gap-4">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                style={{ backgroundColor: h.color + '50' }}
              >
                {h.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium truncate">{h.name}</span>
                  <span className="text-sm font-semibold ml-2 tabular-nums">{h.rate30}%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${h.rate30}%`, backgroundColor: h.color }}
                  />
                </div>
              </div>
              <div className="text-right flex-shrink-0 w-16">
                <p className="text-xs text-muted-foreground">Streak</p>
                <p className="text-sm font-semibold">
                  {h.streak > 0 ? `🔥 ${h.streak}j` : '—'}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
