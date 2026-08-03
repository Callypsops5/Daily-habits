import { useState } from 'react'
import type { Page, Habit, JournalEntry } from './types'
import { defaultHabits, defaultJournalEntries } from './data'
import { today } from './utils'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import HabitsPage from './pages/Habits'
import CalendarPage from './pages/Calendar'
import StatsPage from './pages/Stats'
import JournalPage from './pages/Journal'
import BadgesPage from './pages/Badges'

export default function App() {
  const [page, setPage] = useState<Page>('dashboard')
  const [habits, setHabits] = useState<Habit[]>(defaultHabits)
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>(defaultJournalEntries)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  function toggleHabit(id: string, date: string = today) {
    setHabits(prev =>
      prev.map(h => {
        if (h.id !== id) return h
        const completions = { ...h.completions, [date]: !h.completions[date] }
        return { ...h, completions }
      })
    )
  }

  function addHabit(h: Omit<Habit, 'id' | 'completions'>) {
    setHabits(prev => [...prev, { ...h, id: `h${Date.now()}`, completions: {} }])
  }

  function deleteHabit(id: string) {
    setHabits(prev => prev.filter(h => h.id !== id))
  }

  function saveJournalEntry(entry: JournalEntry) {
    setJournalEntries(prev => {
      const idx = prev.findIndex(e => e.date === entry.date)
      if (idx >= 0) {
        const next = [...prev]
        next[idx] = entry
        return next
      }
      return [...prev, entry]
    })
  }

  const pageProps = { habits, journalEntries, toggleHabit, addHabit, deleteHabit, saveJournalEntry, setPage }

  function navigate(p: Page) {
    setPage(p)
    setSidebarOpen(false)
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden font-sans">
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <Sidebar
        currentPage={page}
        onNavigate={navigate}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="flex-1 overflow-y-auto">
        {/* Mobile top bar */}
        <div className="lg:hidden sticky top-0 z-10 flex items-center gap-3 px-5 py-4 bg-card border-b border-border">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-lg hover:bg-muted transition-colors"
            aria-label="Ouvrir le menu"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <rect x="2" y="4.5" width="16" height="1.5" rx="0.75" />
              <rect x="2" y="9.25" width="16" height="1.5" rx="0.75" />
              <rect x="2" y="14" width="16" height="1.5" rx="0.75" />
            </svg>
          </button>
          <span className="font-serif text-xl">Habitus</span>
        </div>

        <div className="max-w-4xl mx-auto px-5 py-8 lg:px-10">
          {page === 'dashboard' && <Dashboard {...pageProps} />}
          {page === 'habits' && <HabitsPage {...pageProps} />}
          {page === 'calendar' && <CalendarPage {...pageProps} />}
          {page === 'stats' && <StatsPage {...pageProps} />}
          {page === 'journal' && <JournalPage {...pageProps} />}
          {page === 'badges' && <BadgesPage {...pageProps} />}
        </div>
      </main>
    </div>
  )
}
