import { test, expect } from 'pulse:test'
import { Readable, PassThrough } from 'node:stream'
import { Worker } from 'node:worker_threads'
import { once } from 'node:events'
import { act, useState, useTransition } from 'react'
import { createRoot } from 'react-dom/client'

test('ストリームの各要素からワーカーを起動し、結果を受け取る', async () => {
  const chunks = Readable.from([6, 7]).pipe(new PassThrough({ objectMode: true }))
  const jobs = []
  for await (const n of chunks) {
    const w = new Worker(`
      const {workerData, parentPort} = require("node:worker_threads")
      parentPort.postMessage(workerData * 2)
    `, { eval: true, workerData: n })
    jobs.push(once(w, 'message'))
  }
  expect(await Promise.all(jobs)).toEqual([[12], [14]])
})

test('遷移中の幅を保持し、確定後にヒット領域を切り替える', () => {
  function Box() {
    const [width, setWidth] = useState(90)
    const [pending, start] = useTransition()
    return <button style={{ boxSizing: 'border-box', width, height: 40 }}
                   onClick={() => start(() => setWidth(220))}>
      {pending ? '変更中' : '変更'}
    </button>
  }
  const root = createRoot(document.body)
  root.render(<Box />)
  const button = document.querySelector('button')
  button.click()
  expect(button.textContent).toBe('変更中')
  expect(button.getBoundingClientRect().width).toBe(90)
  act(() => {})
  expect(button.textContent).toBe('変更')
  expect(button.getBoundingClientRect().width).toBe(220)
  expect(document.elementFromPoint(180, 25)).toBe(button)
  root.unmount()
})
