export function calculateLeaveDuration(start: string, end: string): number {
  if (!start || !end) return 0
  const s = new Date(start)
  const e = new Date(end)
  if (isNaN(s.getTime()) || isNaN(e.getTime())) return 0
  return Math.ceil((e.getTime() - s.getTime()) / 86400000) + 1
}
