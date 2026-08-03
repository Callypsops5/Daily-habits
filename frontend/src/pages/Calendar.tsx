import { useState } from 'react'
import type { PageProps } from '../types'
import { fmt } from '../utils'

function buildWeeks(): string[][] {
  const end = new Date()
  const start = new Date(end)
  start.setDate(start.getDate() - 364)
  start.setDate(start.getDate() - start.getDay()) // align to Sunday

  const weeks: string[][] = []
  const cursor = new Date(start)
  while (cursor <= end) {
    const week: string[] = []
    for (let d = 0; d < 7; d++) {
      week.push(fmt(new Date(cursor)))
      cursor.setDate(cursor.getDate() + 1)
    }
    weeks.push(week)
  }
  return weeks
}

const MONTHS_FR = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc']
const MONTHS_LONG = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre']
const DAY_LABELS = ['D', 'L', 'M', 'Me', 'J', 'V', 'S']

export default function CalendarPage({ habits }: PageProps) {
  const weeks = buildWeeks()
  const todayStr = fmt(new Date())

  // Build heatmap: date -> count of completed habits
  const heatmap: Record<string, number> = {}
  for (const h of habits) {
    for (const [date, done] of Object.entries(h.completions)) {
      if (done) heatmap[date] = (heatmap[date] ?? 0) + 1
    }
  }

  const maxVal = Math.max(...Object.values(heatmap), 1)

  function getColor(date: string): string {
    if (date > todayStr) return 'transparent'
    const val = heatmap[date] ?? 0
    if (val === 0) return '#EEEEE8'
    const r = val / maxVal
    if (r < 0.25) return '#D4C8FF'
    if (r < 0.5) return '#B09FFF'
    if (r < 0.75) return '#8B6FFF'
    return '#7C5CFC'
  }

  const [hovered, setHovered] = useState<string | null>(null)

  // Month labels: show label at first week of each month
  const monthLabelWeeks = new Set<number>()
  weeks.forEach((week, wi) => {
    const d = new Date(week[0])
    if (d.getDate() <= 7) monthLabelWeeks.add(wi)
    if (wi === 0) monthLabelWeeks.add(0)
  })

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl">Calendrier</h1>
        <p className="text-muted-foreground mt-1">365 jours d'activité en un coup d'œil</p>
      </div>

      {/* Annual heatmap */}
      <div className="bg-card border border-border rounded-2xl p-6 overflow-x-auto">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-medium">Activité annuelle</h2>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span>Moins</span>
            {['#EEEEE8', '#D4C8FF', '#B09FFF', '#8B6FFF', '#7C5CFC'].map(c => (
              <div key={c} className="w-3 h-3 rounded-sm" style={{ backgroundColor: c }} />
            ))}
            <span>Plus</span>
          </div>
        </div>

        <div className="flex gap-1 min-w-max">
          {/* Day labels */}
          <div className="flex flex-col gap-1 mr-1 pt-5">
            {DAY_LABELS.map(d => (
              <div key={d} className="h-3 text-xs text-muted-foreground flex items-center" style={{ width: 14 }}>
                {d}
              </div>
            ))}
          </div>

          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-1">
              {/* Month label */}
              <div className="h-5 text-xs text-muted-foreground leading-5">
                {monthLabelWeeks.has(wi)
                  ? MONTHS_FR[new Date(week[0]).getMonth()]
                  : ''}
              </div>
              {week.map(date => (
                <div
                  key={date}
                  className="w-3 h-3 rounded-sm cursor-default transition-transform hover:scale-125"
                  style={{ backgroundColor: getColor(date) }}
                  onMouseEnter={() => setHovered(date)}
                  onMouseLeave={() => setHovered(null)}
                />
              ))}
            </div>
          ))}
        </div>

        {hovered && (
          <div className="mt-4 text-sm">
            <span className="font-medium">{hovered}</span>
            <span className="text-muted-foreground">
              {' · '}{heatmap[hovered] ?? 0} habitude{(heatmap[hovered] ?? 0) !== 1 ? 's' : ''} complète{(heatmap[hovered] ?? 0) !== 1 ? 's' : ''}
            </span>
          </div>
        )}
      </div>

      {/* Monthly calendar */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <MonthView habits={habits} heatmap={heatmap} todayStr={todayStr} />
      </div>
    </div>
  )
}

function MonthView({ habits, heatmap, todayStr }: { habits: PageProps['habits']; heatmap: Record<string, number>; todayStr: string }) {
  const [ref, setRef] = useState(() => new Date())
  const year = ref.getFullYear()
  const month = ref.getMonth()
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const total = habits.length || 1

  function move(dir: -1 | 1) {
    setRef(r => new Date(r.getFullYear(), r.getMonth() + dir, 1))
  }

  function dayKey(day: number) {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
  }

  const DAY_COLS = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam']

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <button onClick={() => move(-1)} className="p-2 rounded-xl hover:bg-muted transition-colors text-lg leading-none">
          ‹
        </button>
        <h2 className="font-medium">{MONTHS_LONG[month]} {year}</h2>
        <button onClick={() => move(1)} className="p-2 rounded-xl hover:bg-muted transition-colors text-lg leading-none">
          ›
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1">
        {DAY_COLS.map(d => (
          <div key={d} className="text-center text-xs text-muted-foreground py-1.5 font-medium">{d}</div>
        ))}
        {Array.from({ length: firstDay }, (_, i) => <div key={`e-${i}`} />)}
        {Array.from({ length: daysInMonth }, (_, i) => {
          const day = i + 1
          const key = dayKey(day)
          const count = heatmap[key] ?? 0
          const rate = count / total
          const isToday = key === todayStr
          const isFuture = key > todayStr
          return (
            <div
              key={day}
              className={[
                'aspect-square rounded-xl flex flex-col items-center justify-center text-xs transition-all cursor-default',
                isToday ? 'ring-2 ring-primary ring-offset-1' : '',
                isFuture ? 'opacity-30' : '',
              ].join(' ')}
              style={!isFuture && rate > 0 ? {
                backgroundColor: `rgba(124, 92, 252, ${rate * 0.75 + 0.1})`,
                color: rate > 0.55 ? 'white' : '#18181A',
              } : { backgroundColor: isFuture ? 'transparent' : '#F3F3EF' }}
              title={`${count}/${total} habitudes`}
            >
              <span className="font-medium">{day}</span>
              {count > 0 && !isFuture && (
                <span className="text-[9px] opacity-70">{count}/{total}</span>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
