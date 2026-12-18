process.env.TZ = 'Asia/Jerusalem'

import test from 'node:test'
import assert from 'node:assert/strict'
import { localDateStr } from './localDate.js'
import { getWinsForDate, trackWin } from './winTracker.js'

test('uses the local day just after midnight, when UTC is still on the previous day', () => {
  assert.equal(localDateStr('2026-12-17T22:30:00Z'), '2026-12-18')
  assert.equal(localDateStr('2026-12-17T21:30:00Z'), '2026-12-17')
})

test('returns an empty string for missing or invalid dates', () => {
  assert.equal(localDateStr(null), '')
  assert.equal(localDateStr(undefined), '')
  assert.equal(localDateStr('not a date'), '')
})

test('a win tracked just after local midnight is stored under the local day', t => {
  const store = new Map()
  globalThis.localStorage = {
    getItem: k => store.get(k) ?? null,
    setItem: (k, v) => store.set(k, v),
  }
  t.after(() => { delete globalThis.localStorage })
  t.mock.timers.enable({ apis: ['Date'], now: new Date('2026-12-17T22:30:00Z') })

  trackWin('applied')

  assert.deepEqual([...store.keys()], ['wins_2026-12-18'])
  assert.equal(getWinsForDate(0).length, 1)
  assert.equal(getWinsForDate(1).length, 0)
})
