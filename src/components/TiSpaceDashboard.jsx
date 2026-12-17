import { useEffect, useState } from 'react'
import { api } from '../api.js'
import { orderTiSpaceJobs, parseTiSpaceImport } from '../lib/tiSpaceJobs.js'

export default function TiSpaceDashboard() {
  const [jobs, setJobs] = useState([])
  const [paste, setPaste] = useState('')
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    api.getTiSpaceJobs()
      .then(rows => { if (active) setJobs(orderTiSpaceJobs(rows)) })
      .catch(() => { if (active) setError('Could not load TI Space jobs. The database migration may still need to be applied.') })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  const importJobs = async (event) => {
    event.preventDefault()
    setError('')
    setMessage('')
    setSaving(true)
    try {
      const rows = parseTiSpaceImport(paste)
      if (!rows.length) {
        setMessage('No jobs published in the past seven calendar days were found in this copy.')
      } else {
        await api.importTiSpaceJobs(rows)
        setJobs(orderTiSpaceJobs(await api.getTiSpaceJobs()))
        setPaste('')
        setMessage(`Imported ${rows.length} jobs from this page. Repeat for other TI Space result pages.`)
        setOpen(false)
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="ti-space-dashboard" aria-labelledby="ti-space-title">
      <div className="ti-space-heading">
        <div>
          <h2 id="ti-space-title">TI Space jobs this week</h2>
          <p>Jobs you copied from your TI Space results, published in the past seven calendar days.</p>
        </div>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => setOpen(value => !value)}>
          {open ? 'Close import' : 'Import jobs'}
        </button>
      </div>

      {open && (
        <div className="ti-space-import">
          <ol>
            <li>Install or reload the Job Tracker Chrome extension from Settings.</li>
            <li><a href="https://jobs.ti-space.com/ai" target="_blank" rel="noopener noreferrer">Open TI Space AI jobs</a> and sign in there.</li>
            <li>Click <strong>Copy jobs to Job Tracker</strong> on each results page, then paste the copied list here.</li>
          </ol>
          <form onSubmit={importJobs}>
            <label htmlFor="ti-space-paste">Copied TI Space jobs</label>
            <textarea id="ti-space-paste" value={paste} onChange={event => setPaste(event.target.value)} rows="4" placeholder="Paste the copied job list" required />
            <button type="submit" className="btn btn-primary btn-sm" disabled={saving}>{saving ? 'Importing…' : 'Import copied jobs'}</button>
          </form>
          <p className="ti-space-note">Only job title, company, link, and publication date are saved. TI Space login stays in its own tab.</p>
        </div>
      )}

      {error && <p className="ti-space-error" role="alert">{error}</p>}
      {message && <p className="ti-space-message" role="status">{message}</p>}
      {loading ? <p>Loading TI Space jobs…</p> : jobs.length === 0 ? (
        <p className="ti-space-empty">No TI Space jobs imported for this week yet.</p>
      ) : (
        <>
          <p className="ti-space-count">{jobs.length} jobs · New marks the 24 most recent imported jobs</p>
          <ul className="ti-space-list">
            {jobs.map((job, index) => (
              <li key={job.external_id}>
                <a href={job.link} target="_blank" rel="noopener noreferrer">
                  <span className="ti-space-job-text"><strong>{job.role}</strong><span>{job.company}</span></span>
                  {index < 24 && <span className="ti-space-new" aria-label="New job">New</span>}
                  <time dateTime={job.published_on}>{new Date(`${job.published_on}T12:00:00`).toLocaleDateString()}</time>
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}
