import type { Update } from './types'

export function sortUpdatesNewestFirst(items: Update[]): Update[] {
  return [...items].sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat('en', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(`${date}T12:00:00`))
}
