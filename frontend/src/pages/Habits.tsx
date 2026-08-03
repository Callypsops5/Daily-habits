import { useState } from 'react'
import type { Habit, HabitCategory, PageProps } from '../types'
import { today, getStreak, getBestStreak, getCompletionRate } from '../utils'

const CATEGORIES: { id: HabitCategory; label: string; color: string }[] = [
  { id: 'beauty', label: 'Beauté', color: '#FFB5C8' },
  { id: 'health', label: 'Santé', color: '#B5E8FF' },
  { id: 'fitness', label: 'Sport', color: '#B5FFD8' },
  { id: 'mind', label: 'Esprit', color: '#C8B5FF' },
  { id: 'social', label: 'Social', color: '#FFE4B5' },
]

const EMOJIS = ['🌸', '🌙', '💆', '🏃', '📚', '🧘', '💧', '✍️', '🎨', '🎵', '🌿', '🏊', '🚴', '🎯', '💪', '🌅', '🥗', '☕', '🎸', '🌞']

const DEFAULT_FORM = { name: '', category: 'health' as HabitCategory, emoji: '🌿', color: '#B5E8FF' }

export default function HabitsPage({ habits, toggleHabit, addHabit, deleteHabit }: PageProps) {
  const [showModal, setShowModal] = useState(false)
  const [filter, setFilter] = useState<HabitCategory | 'all'>('all')
  const [form, setForm] = useState(DEFAULT_FORM)

  const filtered = filter === 'all' ? habits : habits.filter(h => h.category === filter)

  function handleSubmit() {
    if (!form.name.trim()) return
    addHabit(form)
    setForm(DEFAULT_FORM)
    setShowModal(false)
  }

  function selectCategory(cat: typeof CATEGORIES[0]) {
    setForm(f => ({ ...f, category: cat.id, color: cat.color }))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl">Mes habitudes</h1>
          <p className="text-muted-foreground text-sm mt-1">{habits.length} habitude{habits.length > 1 ? 's' : ''} suivie{habits.length > 1 ? 's' : ''}</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="bg-primary text-primary-foreground px-4 py-2.5 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity"
        >
          + Nouvelle
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        <FilterChip active={filter === 'all'} onClick={() => setFilter('all')}>
          Toutes ({habits.length})
        </FilterChip>
        {CATEGORIES.map(cat => {
          const count = habits.filter(h => h.category === cat.id).length
          if (!count) return null
          return (
            <FilterChip key={cat.id} active={filter === cat.id} onClick={() => setFilter(cat.id)}>
              {cat.label} ({count})
            </FilterChip>
          )
        })}
      </div>

      {/* List */}
      <div className="space-y-3">
        {filtered.map(habit => {
          const streak = getStreak(habit.completions)
          const best = getBestStreak(habit.completions)
          const rate30 = getCompletionRate(habit.completions, 30)
          const done = habit.completions[today]
          const catLabel = CATEGORIES.find(c => c.id === habit.category)?.label

          return (
            <div key={habit.id} className="bg-card border border-border rounded-2xl p-5">
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                  style={{ backgroundColor: habit.color + '50' }}
                >
                  {habit.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-medium">{habit.name}</h3>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">{catLabel}</span>
                  </div>

                  {/* Micro stats */}
                  <div className="flex gap-4 mt-1.5 text-sm flex-wrap">
                    <span>
                      {streak > 0
                        ? <span className="text-accent font-semibold">🔥 {streak}j</span>
                        : <span className="text-muted-foreground">—</span>}
                    </span>
                    <span className="text-muted-foreground">Meilleur : {best}j</span>
                    <span className="text-muted-foreground">{rate30}% / 30j</span>
                  </div>

                  {/* 7-day dots */}
                  <div className="flex gap-1.5 mt-3">
                    {Array.from({ length: 7 }, (_, i) => {
                      const d = new Date()
                      d.setDate(d.getDate() - (6 - i))
                      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
                      return (
                        <div
                          key={i}
                          title={key}
                          className="w-5 h-5 rounded-md"
                          style={{ backgroundColor: habit.completions[key] ? habit.color : '#E6E6E0' }}
                        />
                      )
                    })}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    onClick={() => toggleHabit(habit.id)}
                    className={[
                      'w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all',
                      done ? 'bg-primary border-primary' : 'border-border hover:border-primary/50',
                    ].join(' ')}
                  >
                    {done && (
                      <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                        <path d="M2 5.5l2.5 2.5 4.5-4.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </button>
                  <button
                    onClick={() => deleteHabit(habit.id)}
                    className="w-8 h-8 rounded-full hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors text-lg leading-none"
                  >
                    ×
                  </button>
                </div>
              </div>
            </div>
          )
        })}

        {filtered.length === 0 && (
          <div className="text-center py-16 text-muted-foreground">
            <p className="text-4xl mb-3">🌱</p>
            <p className="font-medium">Aucune habitude dans cette catégorie</p>
            <button onClick={() => setShowModal(true)} className="mt-3 text-primary text-sm font-medium hover:underline">
              En créer une →
            </button>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-end sm:items-center justify-center p-4">
          <div className="bg-card rounded-2xl sm:rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <h2 className="font-serif text-2xl mb-6">Nouvelle habitude</h2>

            <div className="space-y-5">
              <div>
                <label className="text-sm font-semibold block mb-2">Nom</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  placeholder="ex: Méditation du matin"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-muted text-sm focus:outline-none focus:ring-2 focus:ring-ring/30"
                  autoFocus
                />
              </div>

              <div>
                <label className="text-sm font-semibold block mb-2">Catégorie</label>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => selectCategory(cat)}
                      className={[
                        'px-3 py-1.5 rounded-lg text-sm font-medium transition-colors',
                        form.category === cat.id ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/70',
                      ].join(' ')}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold block mb-2">Emoji</label>
                <div className="flex flex-wrap gap-2">
                  {EMOJIS.map(emoji => (
                    <button
                      key={emoji}
                      onClick={() => setForm(f => ({ ...f, emoji }))}
                      className={[
                        'text-xl p-2 rounded-lg transition-all',
                        form.emoji === emoji ? 'bg-secondary ring-2 ring-primary/30 scale-110' : 'hover:bg-muted',
                      ].join(' ')}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-7">
              <button
                onClick={() => { setShowModal(false); setForm(DEFAULT_FORM) }}
                className="flex-1 px-4 py-3 rounded-xl border border-border text-sm font-medium hover:bg-muted transition-colors"
              >
                Annuler
              </button>
              <button
                onClick={handleSubmit}
                disabled={!form.name.trim()}
                className="flex-1 px-4 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Créer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function FilterChip({ children, active, onClick }: { children: React.ReactNode; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={[
        'px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors',
        active ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-border',
      ].join(' ')}
    >
      {children}
    </button>
  )
}
