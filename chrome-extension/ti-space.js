function parsePublishedOn(value) {
  const match = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(value || '')
  if (!match) return null
  const [, day, month, year] = match.map(Number)
  const date = new Date(Date.UTC(year, month - 1, day))
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
    ? `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    : null
}

function visibleJobs() {
  const jobs = new Map()
  for (const link of document.querySelectorAll('a[href^="/jobs/"]')) {
    const url = new URL(link.getAttribute('href'), location.origin)
    const match = /^\/jobs\/(\d+)\/?$/.exec(url.pathname)
    if (!match) continue
    const card = link.closest('.job[data-job-id]') || link.parentElement
    const title = card?.querySelector('.job-title')?.cloneNode(true)
    title?.querySelectorAll('.tag').forEach(tag => tag.remove())
    const role = title?.textContent?.trim()
    const company = card?.querySelector('.job-co')?.firstChild?.textContent?.trim()
    const publishedOn = parsePublishedOn(card?.querySelector('.tag-date[title]')?.getAttribute('title'))
    if (!role || !company || !publishedOn) continue
    jobs.set(match[1], { id: match[1], role, company, url: `${url.origin}/jobs/${match[1]}`, published_on: publishedOn })
  }
  return [...jobs.values()]
}

function showMessage(message) {
  let toast = document.getElementById('jt-toast')
  if (!toast) {
    toast = document.createElement('div')
    toast.id = 'jt-toast'
    document.body.appendChild(toast)
  }
  toast.textContent = message
  setTimeout(() => toast.remove(), 5000)
}

async function copyJobs() {
  const jobs = visibleJobs()
  if (!jobs.length) {
    showMessage('No dated TI Space job cards found. Open your job results and try again.')
    return
  }
  try {
    await navigator.clipboard.writeText(JSON.stringify({ source: 'ti-space', version: 1, jobs }))
    showMessage(`Copied ${jobs.length} visible jobs. Paste them into Job Tracker. Repeat on other result pages.`)
  } catch {
    showMessage('Clipboard access failed. Allow clipboard access for this page and try again.')
  }
}

const button = document.createElement('button')
button.id = 'jt-ti-space-copy'
button.type = 'button'
button.textContent = 'Copy jobs to Job Tracker'
button.addEventListener('click', copyJobs)
document.body.appendChild(button)
