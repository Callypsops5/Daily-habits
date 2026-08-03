import type { Habit, JournalEntry } from './types'
import { fmt, daysAgo, today } from './utils'

function lcg(seed: number) {
  let s = seed >>> 0
  return () => {
    s = ((s * 1664525 + 1013904223) & 0xffffffff) >>> 0
    return s / 0xffffffff
  }
}

function makeCompletions(
  seed: number,
  probability: number,
  days: number,
  todayDone = false
): Record<string, boolean> {
  const rng = lcg(seed)
  const result: Record<string, boolean> = {}
  const base = new Date()
  for (let i = days; i >= 0; i--) {
    const d = new Date(base)
    d.setDate(d.getDate() - i)
    const key = fmt(d)
    if (key === today) {
      if (todayDone) result[key] = true
    } else if (rng() < probability) {
      result[key] = true
    }
  }
  return result
}

export const defaultHabits: Habit[] = [
  {
    id: 'h1',
    name: 'Skin care matin',
    category: 'beauty',
    emoji: '🌸',
    color: '#FFB5C8',
    completions: makeCompletions(11, 0.88, 90, true),
  },
  {
    id: 'h2',
    name: 'Skin care soir',
    category: 'beauty',
    emoji: '🌙',
    color: '#C8B5FF',
    completions: makeCompletions(22, 0.78, 90, false),
  },
  {
    id: 'h3',
    name: 'Hair care',
    category: 'beauty',
    emoji: '💆',
    color: '#FFD4B5',
    completions: makeCompletions(33, 0.42, 90, false),
  },
  {
    id: 'h4',
    name: 'Sport / Exercice',
    category: 'fitness',
    emoji: '🏃',
    color: '#B5FFD8',
    completions: makeCompletions(44, 0.62, 90, true),
  },
  {
    id: 'h5',
    name: 'Lecture 20 min',
    category: 'mind',
    emoji: '📚',
    color: '#FFE4B5',
    completions: makeCompletions(55, 0.68, 90, false),
  },
  {
    id: 'h6',
    name: 'Méditation',
    category: 'mind',
    emoji: '🧘',
    color: '#B5FFF0',
    completions: makeCompletions(66, 0.52, 90, false),
  },
  {
    id: 'h7',
    name: 'Hydratation 2L',
    category: 'health',
    emoji: '💧',
    color: '#B5E8FF',
    completions: makeCompletions(77, 0.72, 90, true),
  },
  {
    id: 'h8',
    name: 'Journaling',
    category: 'mind',
    emoji: '✍️',
    color: '#D4FFB5',
    completions: makeCompletions(88, 0.48, 90, false),
  },
]

export const defaultJournalEntries: JournalEntry[] = [
  { date: daysAgo(1), mood: 4, energy: 4, note: "Belle journée, bien avancé sur mes objectifs." },
  { date: daysAgo(2), mood: 3, energy: 3, note: '' },
  { date: daysAgo(3), mood: 5, energy: 5, note: "Sport le matin, lecture le soir. Journée parfaite !" },
  { date: daysAgo(5), mood: 2, energy: 2, note: "Fatiguée, difficile de maintenir les habitudes ce soir." },
  { date: daysAgo(7), mood: 4, energy: 3, note: '' },
  { date: daysAgo(9), mood: 5, energy: 5, note: "Streak de 7 jours sur la méditation ! 🎉" },
  { date: daysAgo(12), mood: 3, energy: 4, note: '' },
  { date: daysAgo(15), mood: 4, energy: 3, note: "Bon équilibre cette semaine." },
  { date: daysAgo(18), mood: 2, energy: 1, note: "Journée difficile, besoin de repos." },
  { date: daysAgo(22), mood: 5, energy: 4, note: "3 semaines de skin care matin sans interruption ! 🌸" },
  { date: daysAgo(26), mood: 4, energy: 4, note: '' },
  { date: daysAgo(30), mood: 3, energy: 3, note: "Un mois de suivi. Fière du chemin parcouru." },
]
