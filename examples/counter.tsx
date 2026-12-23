import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { renderToStaticMarkup } from 'react-dom/server'

function Counter({ initial = 0 }) {
  const [count, setCount] = useState(initial)
  useEffect(() => {
    document.title = '合計 ' + count
    return () => { document.title = '' }
  }, [count])
  return (
    <button className="counter" onClick={() => setCount(n => n + 1)}>
      クリック数 {count}
    </button>
  )
}

const app = <Counter initial={2} />
console.log('サーバー', renderToStaticMarkup(app))

const host = document.createElement('main')
document.body.appendChild(host)
const root = createRoot(host)
root.render(app)
const button = host.querySelector('.counter')
button.click()
button.click()
console.log('更新後', host.innerHTML)
console.log(document.title)
root.unmount()
console.log('終了後の要素数', host.children.length)
