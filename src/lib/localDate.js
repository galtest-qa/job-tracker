// YYYY-MM-DD in the user's timezone. toISOString() would give the UTC date,
// which is a different day for part of every day outside UTC.
export function localDateStr(value) {
  if (!value) return ''
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return ''
  const pad = n => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}
