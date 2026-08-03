import { useState } from 'react'
import type { PageProps, JournalEntry, Mood } from '../types'
import { today } from '../utils'

const MOODS = [
  { emoji: '😞', label: 'Difficile', bg: '#FFD4D4' },
  { emoji: '😕', label: 'Moyen', bg: '#FFE8D4' },
  { emoji: '😐', label: 'Neutre', bg: '#FFF8D4' },
  { emoji: '🙂', label: 'Bien', bg: '#D4FFE8' },
  { emoji: '😄', label: 'Super !', bg: '#D4F0FF' },
]

const ENERGIES = [
  { emoji: '🪫', label: 'Épuisé·e' },
  { emoji: '😴', label: 'Fatigué·e' },
  { emoji: '⚡', label: 'Correct' },
  { emoji: '🔋', label: 'Énergique' },
  { emoji: '🚀', label: 'Au top !' },
]

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })
}

export default function JournalPage({ journalEntries, saveJournalEntry }: PageProps) {
  const todayEntry = journalEntries.find(e => e.date === today)
  const [mood, setMood] = useState<number>(todayEntry?.mood ?? 0)
  const [energy, setEnergy] = useState<number>(todayEntry?.energy ?? 0)
  const [note, setNote] = useState(todayEntry?.note ?? '')
  const [saved, setSaved] = useState(false)

  const history = [...journalEntries]
    .filter(e => e.date !== today)
    .sort((a, b) => b.date.localeCompare(a.date))

  function handleSave() {
    if (!mood || !energy) return
    saveJournalEntry({ date: today, mood: mood as Mood, energy: energy as Mood, note })
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl">Journal</h1>
        <p className="text-muted-foreground mt-1">Capture ton humeur et tes pensées chaque jour</p>
      </div>

      {/* Today's entry card */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <div className="flex items-baseline justify-between mb-5">
          <h2 className="font-medium">Aujourd'hui</h2>
          <p className="text-sm text-muted-foreground capitalize">{formatDate(today)}</p>
        </div>

        <div className="space-y-6">
          {/* Mood */}
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Humeur</p>
            <div className="flex gap-2">
              {MOODS.map((m, i) => (
                <button
                  key={i}
                  onClick={() => setMood(i + 1)}
                  className={[
                    'flex-1 py-3.5 rounded-xl flex flex-col items-center gap-1 transition-all border-2',
                    mood === i + 1
                      ? 'border-transparent scale-105 shadow-sm'
                      : 'border-transparent hover:bg-muted',
                  ].join(' ')}
                  style={mood === i + 1 ? { backgroundColor: m.bg } : {}}
                >
                  <span className="text-2xl">{m.emoji}</span>
                  <span className="text-xs text-muted-foreground hidden sm:block">{m.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Energy */}
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Énergie</p>
            <div className="flex gap-2">
              {ENERGIES.map((e, i) => (
                <button
                  key={i}
                  onClick={() => setEnergy(i + 1)}
                  className={[
                    'flex-1 py-3.5 rounded-xl flex flex-col items-center gap-1 transition-all',
                    energy === i + 1 ? 'bg-secondary ring-2 ring-primary/30 scale-105' : 'bg-muted hover:bg-border',
                  ].join(' ')}
                >
                  <span className="text-2xl">{e.emoji}</span>
                  <span className="text-xs text-muted-foreground hidden sm:block">{e.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Note */}
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Note libre</p>
            <textarea
              value={note}
              onChange={e => setNote(e.target.value)}
              placeholder="Qu'est-ce qui t'a marqué·e aujourd'hui ?"
              rows={4}
              className="w-full px-4 py-3.5 rounded-xl border border-border bg-muted text-sm focus:outline-none focus:ring-2 focus:ring-ring/30 resize-none"
            />
          </div>

          <button
            onClick={handleSave}
            disabled={!mood || !energy}
            className={[
              'w-full py-3 rounded-xl font-medium text-sm transition-all duration-200',
              saved
                ? 'bg-green-500 text-white'
                : mood && energy
                  ? 'bg-primary text-primary-foreground hover:opacity-90'
                  : 'bg-muted text-muted-foreground cursor-not-allowed',
            ].join(' ')}
          >
            {saved ? '✓ Enregistré !' : 'Enregistrer'}
          </button>
        </div>
      </div>

      {/* History */}
      {history.length > 0 && (
        <div>
          <h2 className="font-medium text-lg mb-4">Historique</h2>
          <div className="space-y-3">
            {history.map(entry => {
              const moodDef = MOODS[(entry.mood ?? 3) - 1]
              const energyDef = ENERGIES[(entry.energy ?? 3) - 1]
              return (
                <div
                  key={entry.date}
                  className="bg-card border border-border rounded-xl p-4 flex items-center gap-4"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                    style={{ backgroundColor: moodDef?.bg }}
                  >
                    {moodDef?.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium capitalize leading-snug">{formatDate(entry.date)}</p>
                    <div className="flex items-center gap-3 mt-0.5 flex-wrap">
                      <span className="text-xs text-muted-foreground">Humeur : {moodDef?.label}</span>
                      <span className="text-xs text-muted-foreground">Énergie : {energyDef?.label}</span>
                    </div>
                    {entry.note && (
                      <p className="text-sm text-muted-foreground mt-1 line-clamp-1 italic">"{entry.note}"</p>
                    )}
                  </div>
                  <span className="text-xl flex-shrink-0">{energyDef?.emoji}</span>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
