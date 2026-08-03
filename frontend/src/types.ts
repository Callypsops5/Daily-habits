export type HabitCategory = 'beauty' | 'health' | 'fitness' | 'mind' | 'social'
export type Page = 'dashboard' | 'habits' | 'calendar' | 'stats' | 'journal' | 'badges'
export type Mood = 1 | 2 | 3 | 4 | 5

export interface Habit {
  id: string
  name: string
  category: HabitCategory
  emoji: string
  color: string
  completions: Record<string, boolean>
}

export interface JournalEntry {
  date: string
  mood: Mood
  energy: Mood
  note: string
}

export interface PageProps {
  habits: Habit[]
  journalEntries: JournalEntry[]
  toggleHabit: (id: string, date?: string) => void
  addHabit: (h: Omit<Habit, 'id' | 'completions'>) => void
  deleteHabit: (id: string) => void
  saveJournalEntry: (entry: JournalEntry) => void
  setPage: (p: Page) => void
}
