import { Worker, isMainThread, parentPort, threadId, workerData } from 'node:worker_threads'
import { once } from 'node:events'

// Run this file in three independent interpreters. Only data is shared by copy.
if (isMainThread) {
  const workers = [1, 2, 3].map(n => new Worker(__filename, { workerData: n }))
  for (const worker of workers) worker.postMessage(14)
  const results = await Promise.all(workers.map(w => once(w, 'message')))
  for (const row of results) console.log(row[0])
} else {
  parentPort.on('message', n => {
    parentPort.postMessage({ threadId, result: n * workerData })
    parentPort.close()
  })
}
