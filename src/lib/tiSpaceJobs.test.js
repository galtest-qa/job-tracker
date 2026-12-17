import test from 'node:test'
import assert from 'node:assert/strict'
import { orderTiSpaceJobs, parseTiSpaceImport, recentTiSpaceCutoff } from './tiSpaceJobs.js'

const now = new Date(2026, 11, 17, 12)
const job = (id, published_on) => ({ id, role: 'Engineer', company: 'Example', url: `https://jobs.ti-space.com/jobs/${id}`, published_on })

test('imports only dated jobs from the current seven calendar days and deduplicates IDs', () => {
  const rows = parseTiSpaceImport(JSON.stringify({ source: 'ti-space', version: 1, jobs: [
    job('42', '2026-12-11'), job('42', '2026-12-11'), job('43', '2026-12-10'), job('44', '2026-12-17'),
  ] }), now)
  assert.equal(recentTiSpaceCutoff(now), '2026-12-11')
  assert.deepEqual(rows.map(row => row.external_id), ['42', '44'])
  assert.deepEqual(Object.keys(rows[0]), ['external_id', 'role', 'company', 'link', 'published_on'])
})

test('rejects links outside TI Space and impossible dates', () => {
  assert.throws(() => parseTiSpaceImport(JSON.stringify({ source: 'ti-space', version: 1, jobs: [{ ...job('1', '2026-12-17'), url: 'https://other.example/jobs/1' }] }), now))
  assert.throws(() => parseTiSpaceImport(JSON.stringify({ source: 'ti-space', version: 1, jobs: [job('1', '2026-02-31')] }), now))
})

test('orders newest publication dates then newest numeric source IDs', () => {
  assert.deepEqual(orderTiSpaceJobs([
    { external_id: '9', published_on: '2026-12-17' },
    { external_id: '10', published_on: '2026-12-17' },
    { external_id: '20', published_on: '2026-12-16' },
  ]).map(row => row.external_id), ['10', '9', '20'])
})
