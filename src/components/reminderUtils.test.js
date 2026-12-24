import test from 'node:test'
import assert from 'node:assert/strict'
import { formatDue } from './reminderUtils.js'

test('at 22:00, a reminder due tomorrow at 08:00 is shown as 1 day away', t => {
  t.mock.timers.enable({ apis: ['Date'], now: new Date(2026, 11, 17, 22, 0) })
  assert.equal(formatDue({ due_at: new Date(2026, 11, 18, 8, 0).toISOString() }), 'in 1d')
})
