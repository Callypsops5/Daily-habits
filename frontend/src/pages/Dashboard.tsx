import { useState } from 'react'
import type { PageProps } from '../types'
import { today, getStreak, getBestStreak } from '../utils'

const MOODS = ['😞', '😕', '😐', '🙂', '😄']
const ENERGIES = ['🪫', '😴', '⚡', '🔋', '🚀']

export default function Dashboard({ habits, journalEntries, toggleHabit, saveJournalEntry, setPage }: PageProps) {
  const todayEntry = journalEntries.find(e => e.date === today)
  const [mood, setMood] = useState<number>(todayEntry?.mood ?? 0)
  const [energy, setEnergy] = useState<number>(todayEntry?.energy ?? 0)

  const hour = new Date().getHours()
  const greeting = hour < 5 ? 'Bonne nuit' : hour < 12 ? 'Bonjour' : hour < 18 ? 'Bon après-midi' : 'Bonsoir'
  const dayName = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })

  const todayCount = habits.filter(h => h.completions[today]).length
  const rate = habits.length ? Math.round((todayCount / habits.length) * 100) : 0

  const topStreaks = habits
    .map(h => ({ ...h, streak: getStreak(h.completions) }))
    .filter(h => h.streak > 0)
    .sort((a, b) => b.streak - a.streak)
    .slice(0, 4)

  const thisMonth = today.slice(0, 7)
  const monthTotal = habits.reduce((acc, h) =>
    acc + Object.entries(h.completions).filter(([k, v]) => v && k.startsWith(thisMonth)).length, 0)

  function saveMood(m: number, e: number) {
    saveJournalEntry({
      date: today,
      mood: m as any,
      energy: e as any,
      note: todayEntry?.note ?? '',
    })
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <p className="text-sm text-muted-foreground capitalize">{dayName}</p>
        <h1 className="font-serif text-4xl lg:text-5xl mt-1 leading-tight">
          {greeting}, Sophie ✨
        </h1>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Today progress */}
        <div className="bg-primary text-primary-foreground rounded-2xl p-6 sm:row-span-1">
          <p className="text-sm opacity-70 font-medium">Aujourd'hui</p>
          <div className="mt-3 flex items-baseline gap-1">
            <span className="font-serif text-6xl font-light leading-none">{rate}</span>
            <span className="text-2xl opacity-80">%</span>
          </div>
          <p className="mt-2 opacity-70 text-sm">{todayCount} / {habits.length} habitudes</p>
          <div className="mt-4 h-1.5 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all duration-700"
              style={{ width: `${rate}%` }}
            />
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6">
          <p className="text-sm text-muted-foreground font-medium">Meilleur streak</p>
          <p className="font-serif text-5xl mt-3 leading-none">
            {Math.max(...habits.map(h => getBestStreak(h.completions)), 0)}
          </p>
          <p className="text-xs text-muted-foreground mt-2">jours consécutifs 🔥</p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6">
          <p className="text-sm text-muted-foreground font-medium">Ce mois-ci</p>
          <p className="font-serif text-5xl mt-3 leading-none">{monthTotal}</p>
          <p className="text-xs text-muted-foreground mt-2">complétions ✅</p>
        </div>
      </div>

      {/* Today's habits */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-medium text-lg">Habitudes du jour</h2>
          <button
            onClick={() => setPage('habits')}
            className="text-sm text-primary hover:opacity-70 transition-opacity font-medium"
          >
            Gérer →
          </button>
        </div>
        <div className="grid gap-2">
          {habits.map(habit => {
            const done = habit.completions[today]
            const streak = getStreak(habit.completions)
            return (
              <button
                key={habit.id}
                onClick={() => toggleHabit(habit.id)}
                className={[
                  'flex items-center gap-4 p-4 rounded-xl border transition-all text-left group',
                  done
                    ? 'bg-muted border-border opacity-60'
                    : 'bg-card border-border hover:border-primary/40 hover:shadow-sm',
                ].join(' ')}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{ backgroundColor: habit.color + '50' }}
                >
                  {habit.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`font-medium text-sm ${done ? 'line-through text-muted-foreground' : ''}`}>
                    {habit.name}
                  </p>
                  {streak > 0 && (
                    <p className="text-xs text-muted-foreground mt-0.5">🔥 {streak} jour{streak > 1 ? 's' : ''} de suite</p>
                  )}
                </div>
                <div
                  className={[
                    'w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all',
                    done ? 'bg-primary border-primary' : 'border-border group-hover:border-primary/50',
                  ].join(' ')}
                >
                  {done && (
                    <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                      <path d="M2 5.5l2.5 2.5 4.5-4.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Mood check-in */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <h2 className="font-medium mb-5">Comment tu te sens aujourd'hui ?</h2>
        <div className="space-y-5">
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Humeur</p>
            <div className="flex gap-2">
              {MOODS.map((m, i) => (
                <button
                  key={i}
                  onClick={() => { setMood(i + 1); saveMood(i + 1, energy) }}
                  className={[
                    'flex-1 text-2xl py-3 rounded-xl transition-all',
                    mood === i + 1 ? 'bg-secondary ring-2 ring-primary/30 scale-105' : 'hover:bg-muted',
                  ].join(' ')}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Énergie</p>
            <div className="flex gap-2">
              {ENERGIES.map((e, i) => (
                <button
                  key={i}
                  onClick={() => { setEnergy(i + 1); saveMood(mood, i + 1) }}
                  className={[
                    'flex-1 text-2xl py-3 rounded-xl transition-all',
                    energy === i + 1 ? 'bg-secondary ring-2 ring-primary/30 scale-105' : 'hover:bg-muted',
                  ].join(' ')}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Active streaks */}
      {topStreaks.length > 0 && (
        <div>
          <h2 className="font-medium text-lg mb-4">🔥 Streaks actifs</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {topStreaks.map(habit => (
              <div
                key={habit.id}
                className="bg-card border border-border rounded-xl p-4 flex items-center gap-3"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{ backgroundColor: habit.color + '50' }}
                >
                  {habit.emoji}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium truncate text-muted-foreground">{habit.name}</p>
                  <p className="text-primary font-bold text-sm">{habit.streak}j 🔥</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
