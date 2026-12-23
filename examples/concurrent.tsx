import { act, Suspense, use, useState, useTransition } from 'react'
import { createRoot } from 'react-dom/client'

// Keep the old result visible until the next selection is ready.
const first = Promise.withResolvers()
const next = Promise.withResolvers()

function Result({ resource }) {
  return <strong>{use(resource)}</strong>
}

function Search() {
  const [resource, select] = useState(first.promise)
  const [pending, start] = useTransition()
  return (
    <section>
      <button onClick={() => start(() => select(next.promise))}>
        {pending ? '更新中…' : '更新'}
      </button>
      <Suspense fallback={<span>読み込み中…</span>}>
        <Result resource={resource} />
      </Suspense>
    </section>
  )
}

const root = createRoot(document.body)
root.render(<Search />)
console.log(document.body.textContent)
await act(async () => { first.resolve('東京') })
console.log(document.body.textContent)
document.querySelector('button').click()
console.log(document.body.textContent)
await act(async () => { next.resolve('京都') })
console.log(document.body.textContent)
root.unmount()
