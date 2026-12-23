import { createReadStream } from 'node:fs'
import { Transform } from 'node:stream'
import { pipeline } from 'node:stream/promises'

// Feed small byte chunks through the UTF-8 decoder and into a transform.
// With highWaterMark 1 the consumer regularly has to signal drain.
const input = createReadStream(__dirname + '/page.html', { encoding: 'utf8', highWaterMark: 17 })
const upper = new Transform({
  highWaterMark: 1,
  transform(chunk, encoding, done) {
    setTimeout(() => done(null, chunk.toString().toUpperCase()), 1)
  }
})
await pipeline(input, upper, process.stdout)
