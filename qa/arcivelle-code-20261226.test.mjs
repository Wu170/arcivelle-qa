import { test } from 'node:test'
import assert from 'node:assert/strict'

test('a targeted edit preserves surrounding CRLF characters', () => {
  const source = 'first\r\nbefore\r\nlast\r\n'
  assert.equal(source.replace('before', 'after'), 'first\r\nafter\r\nlast\r\n')
})
