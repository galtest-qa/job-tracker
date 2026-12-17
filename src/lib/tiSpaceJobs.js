export function recentTiSpaceCutoff(now = new Date()) {
  const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

export function parseTiSpaceImport(text, now = new Date()) {
  if (text.length > 200000) throw new Error('The copied job list is too large.')
  let payload
  try { payload = JSON.parse(text) } catch { throw new Error('Paste the job list copied by the TI Space extension button.') }
  if (payload?.source !== 'ti-space' || payload?.version !== 1 || !Array.isArray(payload.jobs) || payload.jobs.length > 500) {
    throw new Error('Paste a supported TI Space job list (up to 500 jobs).')
  }
  const cutoff = recentTiSpaceCutoff(now)
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
  const jobs = new Map()
  for (const job of payload.jobs) {
    const id = String(job?.id ?? '')
    const role = typeof job?.role === 'string' && job.role.trim()
    const company = typeof job?.company === 'string' && job.company.trim()
    const date = job?.published_on
    let url
    try { url = new URL(job?.url) } catch { throw new Error('A copied job has an invalid link.') }
    const parts = typeof date === 'string' && /^(\d{4})-(\d{2})-(\d{2})$/.exec(date)
    const parsedDate = parts && new Date(`${date}T00:00:00Z`)
    const validDate = parsedDate && !Number.isNaN(parsedDate.getTime()) && parsedDate.toISOString().slice(0, 10) === date
    if (!/^\d+$/.test(id) || !Number.isSafeInteger(Number(id)) || !role || role.length > 200 || !company || company.length > 120 || !validDate || url.origin !== 'https://jobs.ti-space.com' || url.pathname !== `/jobs/${id}`) {
      throw new Error('A copied job is missing a valid title, company, date, or TI Space link.')
    }
    if (date >= cutoff && date <= today) jobs.set(id, { external_id: id, role, company, link: url.origin + url.pathname, published_on: date })
  }
  return [...jobs.values()]
}

export function orderTiSpaceJobs(jobs) {
  return [...jobs].sort((a, b) => b.published_on.localeCompare(a.published_on) || Number(b.external_id) - Number(a.external_id))
}
