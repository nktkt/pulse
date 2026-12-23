import { test, expect } from 'pulse:test'

test('日本語と記号をHTMLに変換する', async () => {
  const title = await Promise.resolve('雪 & <光>')
  const Tag = ({ children }) => <span className="tag">{children}</span>
  expect(Pulse.render(<Tag>{title}</Tag>)).toBe('<span class="tag">雪 &amp; &lt;光&gt;</span>')
})

test('Promiseの結果とエラーを検証する', async () => {
  const sum = Promise.all([Promise.resolve(20), 22]).then(xs => xs[0] + xs[1])
  expect(sum instanceof Promise).toBe(true)
  await expect(sum).resolves.toBe(42)
  await expect(Promise.reject(new Error('終了'))).rejects.toThrow('終了')
})
