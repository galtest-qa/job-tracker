// Lifecycle process management; all application behavior remains in server.js.
import { spawn } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync, unlinkSync, openSync, closeSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'

const root = fileURLToPath(new URL('../../../../', import.meta.url))
const server = resolve(root, 'server.js')
const state = '/workspace/.islo/machine/pr-delivery-reader/job-tracker/api'
const pidFile = `${state}/pid`
const url = 'http://127.0.0.1:3001'
mkdirSync(state, { recursive: true })
const emit = value => console.log(JSON.stringify({ schema: 1, ...value }))
function pid() {
  try {
    const value = Number(readFileSync(pidFile, 'utf8').trim())
    if (!Number.isSafeInteger(value) || value <= 1) return null
    const command = readFileSync(`/proc/${value}/cmdline`, 'utf8').split('\0')
    return command.includes(server) ? value : null
  } catch { return null }
}
function clearPid() { try { unlinkSync(pidFile) } catch (e) { if (e.code !== 'ENOENT') throw e } }
async function probe() {
  try {
    const response = await fetch(`${url}/api/columns`, { signal: AbortSignal.timeout(2000) })
    const columns = await response.json()
    return response.ok && Array.isArray(columns) && columns.some(c => c.name === 'Backlog' && c.is_default === 1)
  } catch { return false }
}
async function launch() {
  if (!pid()) {
    // Fail on a conflicting listener rather than claiming another process as ours.
    const { createServer } = await import('node:net')
    await new Promise((ok, fail) => {
      const check = createServer()
      check.once('error', fail)
      check.listen(3001, '0.0.0.0', () => check.close(ok))
    })
    const log = openSync(`${state}/startup.log`, 'a', 0o600)
    let child
    try { child = spawn(process.execPath, [server], { cwd: root, detached: true, stdio: ['ignore', log, log] }) }
    finally { closeSync(log) }
    await new Promise((ok, fail) => { child.once('spawn', ok); child.once('error', fail) })
    writeFileSync(pidFile, String(child.pid), { mode: 0o600 })
    child.unref()
    console.error('Job Tracker API launched; startup logs are in its runtime output directory.')
  }
  for (let attempt = 0; attempt < 60; attempt++) {
    if (!pid()) throw new Error('API exited before becoming healthy; inspect its local startup log.')
    if (await probe()) return
    await delay(250)
  }
  throw new Error('API readiness timed out.')
}
try {
  switch (process.argv[2]) {
    case 'start':
      await launch()
      break
    case 'start-verification':
      await launch()
      emit({ targets: [{ name: 'job-tracker-api', url }] })
      break
    case 'health':
      if (!pid() || !await probe()) throw new Error('API readiness check failed.')
      emit({ status: 'healthy' })
      break
    case 'status':
      emit({ state: pid() ? 'running' : 'stopped' })
      break
    case 'stop': {
      const value = pid()
      if (value) {
        process.kill(-value, 'SIGTERM')
        for (let attempt = 0; attempt < 80 && pid(); attempt++) await delay(100)
        if (pid()) throw new Error('API did not stop after SIGTERM.')
      }
      clearPid()
      break
    }
    default: throw new Error('Unknown lifecycle action.')
  }
} catch (error) {
  // Avoid printing request bodies, environment values or repository startup logs.
  console.error(error.code ? `API lifecycle failed (${error.code}).` : error.message)
  process.exitCode = 1
}
