import type { Page } from '../types'

const NAV = [
  { id: 'dashboard' as Page, label: 'Tableau de bord', icon: '⊞' },
  { id: 'habits' as Page, label: 'Habitudes', icon: '◎' },
  { id: 'calendar' as Page, label: 'Calendrier', icon: '▦' },
  { id: 'stats' as Page, label: 'Statistiques', icon: '▴' },
  { id: 'journal' as Page, label: 'Journal', icon: '◻' },
  { id: 'badges' as Page, label: 'Badges', icon: '✦' },
]

interface Props {
  currentPage: Page
  onNavigate: (p: Page) => void
  isOpen: boolean
  onClose: () => void
}

export default function Sidebar({ currentPage, onNavigate, isOpen }: Props) {
  return (
    <aside
      className={[
        'fixed lg:relative z-30 lg:z-auto',
        'w-60 h-full flex-shrink-0',
        'bg-card border-r border-border',
        'flex flex-col',
        'transition-transform duration-200 ease-out',
        isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
      ].join(' ')}
    >
      {/* Brand */}
      <div className="px-6 pt-7 pb-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold">
            ✦
          </div>
          <span className="font-serif text-[22px] tracking-tight">Habitus</span>
        </div>
        <p className="text-xs text-muted-foreground mt-1.5 ml-11 leading-snug">
          Construis ta meilleure version
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-5 space-y-0.5 overflow-y-auto">
        {NAV.map(item => {
          const active = currentPage === item.id
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={[
                'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150',
                active
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-foreground hover:bg-muted',
              ].join(' ')}
            >
              <span className="text-base w-5 text-center leading-none">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          )
        })}
      </nav>

      {/* User chip */}
      <div className="px-4 pb-5 pt-3 border-t border-border">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-muted cursor-pointer transition-colors">
          <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-base flex-shrink-0">
            🌸
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium leading-none">Sophie M.</p>
            <p className="text-xs text-muted-foreground mt-0.5">Niveau 7 · 234 pts</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
