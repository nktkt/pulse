import assert from 'node:assert/strict'
import { Buffer } from 'node:buffer'
import { EventEmitter, once } from 'node:events'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'

const folder = await mkdtemp(join(tmpdir(), 'pulse-'))
try {
  const file = join(folder, '挨拶.txt')
  const message = Buffer.from('こんにちは、Pulse！', 'utf8')
  await writeFile(file, message)
  const bytes = await readFile(file)
  assert.equal(bytes.equals(message), true)

  const bus = new EventEmitter()
  const ready = once(bus, 'ready')
  await delay(1)
  bus.emit('ready', bytes.toString(), bytes.length)
  const [text, size] = await ready
  console.log(text, size, 'bytes')
} finally {
  await rm(folder, { recursive: true })
}
