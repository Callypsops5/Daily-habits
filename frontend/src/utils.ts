export const fmt = (d: Date): string => {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export const today = fmt(new Date())

export const daysAgo = (n: number): string => {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return fmt(d)
}

export function getStreak(completions: Record<string, boolean>): number {
  const d = new Date()
  if (!completions[fmt(d)]) {
    d.setDate(d.getDate() - 1)
    if (!completions[fmt(d)]) return 0
  }
  let streak = 0
  while (completions[fmt(d)]) {
    streak++
    d.setDate(d.getDate() - 1)
  }
  return streak
}

export function getBestStreak(completions: Record<string, boolean>): number {
  const dates = Object.keys(completions).filter(k => completions[k]).sort()
  if (!dates.length) return 0
  let best = 1, current = 1
  for (let i = 1; i < dates.length; i++) {
    const diff = Math.round(
      (new Date(dates[i]).getTime() - new Date(dates[i - 1]).getTime()) / 86400000
    )
    if (diff === 1) {
      current++
      best = Math.max(best, current)
    } else {
      current = 1
    }
  }
  return best
}

export function getCompletionRate(completions: Record<string, boolean>, days: number): number {
  let completed = 0
  const base = new Date()
  for (let i = 0; i < days; i++) {
    const d = new Date(base)
    d.setDate(d.getDate() - i)
    if (completions[fmt(d)]) completed++
  }
  return Math.round((completed / days) * 100)
}
