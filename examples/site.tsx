// Start with ./bin/pulse examples/site.tsx and open the printed URL.
import { createServer } from 'node:http'
import { URL } from 'node:url'
import { renderToStaticMarkup } from 'react-dom/server'

function Page({ name, visits }) {
  return (
    <html lang="ja">
      <head>
        <meta charSet="utf-8" />
        <title>Pulse でつくるページ</title>
      </head>
      <body style={{ backgroundColor: '#f3f0e9', color: '#202f31', fontFamily: 'system-ui', margin: 0 }}>
        <main style={{ maxWidth: 620, margin: '12vh auto', padding: 32 }}>
          <p style={{ color: '#12655d', fontWeight: 700 }}>Pulse / こんにちは</p>
          <h1>ようこそ、{name}さん。</h1>
          <p>このページへのアクセスは {visits} 回目です。</p>
          <form action="/" method="get">
            <label htmlFor="name">お名前 </label>
            <input id="name" name="name" value={name} style={{ padding: 8 }} />
            <button type="submit" style={{ marginLeft: 8, padding: '8px 16px' }}>更新</button>
          </form>
        </main>
      </body>
    </html>
  )
}

let visits = 0
const server = createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost')
  if (url.pathname !== '/') {
    res.writeHead(404)
    res.end('Not found')
    return
  }
  const name = url.searchParams.get('name') || 'ゲスト'
  const html = renderToStaticMarkup(<Page name={name} visits={++visits} />)
  res.setHeader('Content-Type', 'text/html; charset=utf-8')
  res.end('<!doctype html>' + html)
})

server.listen(Number(process.env.PORT ?? 3000), '127.0.0.1', () => {
  console.log('http://127.0.0.1:' + server.address().port + '/')
})
