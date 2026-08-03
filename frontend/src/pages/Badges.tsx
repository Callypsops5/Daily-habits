import type { PageProps, Habit, JournalEntry } from '../types'
import { getBestStreak } from '../utils'

interface BadgeDef {
  id: string
  name: string
  description: string
  emoji: string
  rarity: 'common' | 'rare' | 'epic'
  check: (habits: Habit[], entries: JournalEntry[]) => boolean
  progress?: (habits: Habit[], entries: JournalEntry[]) => { current: number; total: number }
}

const BADGES: BadgeDef[] = [
  {
    id: 'first_step',
    name: 'Premier pas',
    description: 'Complète ta première habitude',
    emoji: '🌱',
    rarity: 'common',
    check: habits => habits.some(h => Object.values(h.completions).some(Boolean)),
  },
  {
    id: 'habit_creator',
    name: 'Architecte',
    description: 'Crée 5 habitudes',
    emoji: '🗂️',
    rarity: 'common',
    check: habits => habits.length >= 5,
    progress: habits => ({ current: Math.min(habits.length, 5), total: 5 }),
  },
  {
    id: 'week_warrior',
    name: 'Warrior',
    description: 'Maintiens un streak de 7 jours',
    emoji: '⚔️',
    rarity: 'common',
    check: habits => habits.some(h => getBestStreak(h.completions) >= 7),
    progress: habits => ({ current: Math.min(Math.max(...habits.map(h => getBestStreak(h.completions)), 0), 7), total: 7 }),
  },
  {
    id: 'beauty_devotee',
    name: 'Beauty Queen',
    description: '30 complétions de beauté',
    emoji: '💄',
    rarity: 'common',
    check: habits => {
      const n = habits.filter(h => h.category === 'beauty')
        .reduce((a, h) => a + Object.values(h.completions).filter(Boolean).length, 0)
      return n >= 30
    },
    progress: habits => {
      const n = habits.filter(h => h.category === 'beauty')
        .reduce((a, h) => a + Object.values(h.completions).filter(Boolean).length, 0)
      return { current: Math.min(n, 30), total: 30 }
    },
  },
  {
    id: 'fitness_fan',
    name: 'Athlète',
    description: '20 séances de sport complètes',
    emoji: '🏆',
    rarity: 'rare',
    check: habits => {
      const n = habits.filter(h => h.category === 'fitness')
        .reduce((a, h) => a + Object.values(h.completions).filter(Boolean).length, 0)
      return n >= 20
    },
    progress: habits => {
      const n = habits.filter(h => h.category === 'fitness')
        .reduce((a, h) => a + Object.values(h.completions).filter(Boolean).length, 0)
      return { current: Math.min(n, 20), total: 20 }
    },
  },
  {
    id: 'journaler',
    name: 'Journaliste',
    description: '10 entrées dans le journal',
    emoji: '📓',
    rarity: 'common',
    check: (_, entries) => entries.length >= 10,
    progress: (_, entries) => ({ current: Math.min(entries.length, 10), total: 10 }),
  },
  {
    id: 'centurion',
    name: 'Centurion',
    description: '100 complétions au total',
    emoji: '💯',
    rarity: 'rare',
    check: habits => {
      const n = habits.reduce((a, h) => a + Object.values(h.completions).filter(Boolean).length, 0)
      return n >= 100
    },
    progress: habits => {
      const n = habits.reduce((a, h) => a + Object.values(h.completions).filter(Boolean).length, 0)
      return { current: Math.min(n, 100), total: 100 }
    },
  },
  {
    id: 'month_master',
    name: 'Maître du mois',
    description: '30 jours de streak consécutifs',
    emoji: '👑',
    rarity: 'epic',
    check: habits => habits.some(h => getBestStreak(h.completions) >= 30),
    progress: habits => ({
      current: Math.min(Math.max(...habits.map(h => getBestStreak(h.completions)), 0), 30),
      total: 30,
    }),
  },
  {
    id: 'zen_master',
    name: 'Esprit zen',
    description: '15 séances de méditation ou lecture',
    emoji: '🧘',
    rarity: 'rare',
    check: habits => {
      const n = habits.filter(h => h.category === 'mind')
        .reduce((a, h) => a + Object.values(h.completions).filter(Boolean).length, 0)
      return n >= 15
    },
    progress: habits => {
      const n = habits.filter(h => h.category === 'mind')
        .reduce((a, h) => a + Object.values(h.completions).filter(Boolean).length, 0)
      return { current: Math.min(n, 15), total: 15 }
    },
  },
]

const RARITY_STYLES = {
  common: { label: 'Commun', color: '#8C8C85', bg: '#F3F3EF' },
  rare: { label: 'Rare', color: '#5B3FD9', bg: '#EEE9FF' },
  epic: { label: 'Épique', color: '#B45309', bg: '#FEF3C7' },
}

export default function BadgesPage({ habits, journalEntries }: PageProps) {
  const unlocked = BADGES.filter(b => b.check(habits, journalEntries))
  const locked = BADGES.filter(b => !b.check(habits, journalEntries))

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl">Badges & Récompenses</h1>
        <p className="text-muted-foreground mt-1">{unlocked.length} / {BADGES.length} badges débloqués</p>
      </div>

      {/* Overall progress */}
      <div className="bg-primary text-primary-foreground rounded-2xl p-6">
        <div className="flex items-end justify-between mb-3">
          <div>
            <p className="text-sm opacity-70 font-medium">Collection</p>
            <p className="font-serif text-4xl mt-1">{unlocked.length}<span className="text-xl opacity-70"> / {BADGES.length}</span></p>
          </div>
          <p className="text-5xl">🏆</p>
        </div>
        <div className="h-2 bg-white/20 rounded-full overflow-hidden">
          <div
            className="h-full bg-white rounded-full transition-all duration-700"
            style={{ width: `${(unlocked.length / BADGES.length) * 100}%` }}
          />
        </div>
        <p className="text-xs opacity-60 mt-2">{Math.round((unlocked.length / BADGES.length) * 100)}% complété</p>
      </div>

      {/* Unlocked */}
      {unlocked.length > 0 && (
        <div>
          <h2 className="font-medium text-lg mb-4">🎉 Débloqués</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {unlocked.map(badge => {
              const rarity = RARITY_STYLES[badge.rarity]
              return (
                <div key={badge.id} className="bg-card border border-border rounded-2xl p-5 text-center relative overflow-hidden">
                  <div className="text-4xl mb-3">{badge.emoji}</div>
                  <h3 className="font-semibold text-sm">{badge.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1 leading-snug">{badge.description}</p>
                  <span
                    className="inline-block mt-3 text-xs font-medium px-2 py-0.5 rounded-full"
                    style={{ backgroundColor: rarity.bg, color: rarity.color }}
                  >
                    {rarity.label}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Locked */}
      {locked.length > 0 && (
        <div>
          <h2 className="font-medium text-lg mb-4">🔒 À débloquer</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {locked.map(badge => {
              const prog = badge.progress?.(habits, journalEntries)
              const rarity = RARITY_STYLES[badge.rarity]
              return (
                <div key={badge.id} className="bg-card border border-border rounded-2xl p-5 flex items-center gap-4 opacity-60">
                  <div className="text-3xl flex-shrink-0 grayscale">{badge.emoji}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold text-sm">{badge.name}</h3>
                      <span
                        className="text-xs font-medium px-1.5 py-0.5 rounded-full"
                        style={{ backgroundColor: rarity.bg, color: rarity.color }}
                      >
                        {rarity.label}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">{badge.description}</p>
                    {prog && (
                      <div className="mt-2.5">
                        <div className="flex justify-between text-xs text-muted-foreground mb-1">
                          <span>{prog.current} / {prog.total}</span>
                          <span>{Math.round((prog.current / prog.total) * 100)}%</span>
                        </div>
                        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary/40 rounded-full transition-all"
                            style={{ width: `${(prog.current / prog.total) * 100}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
