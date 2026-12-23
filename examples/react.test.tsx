import { useState } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import { test, expect } from 'pulse:test'

test('既存のボタンにクリック処理を付けて再利用する', () => {
  function Counter() {
    const [count, increment] = useState(0)
    return <button onClick={() => increment(n => n + 1)}>{count}</button>
  }

  const host = document.createElement('div')
  host.innerHTML = renderToString(<Counter />)
  const button = host.querySelector('button')
  const root = hydrateRoot(host, <Counter />)
  button.click()
  expect(host.firstChild).toBe(button)
  expect(host.textContent).toBe('1')
  root.unmount()
  expect(host.innerHTML).toBe('')
})
