// Run with ./bin/pulse examples/async.tsx
type Task = { name: string; ms: number }

async function finish({ name, ms }: Task): Promise<string> {
  await new Promise(resolve => setTimeout(resolve, ms))
  return name
}

const tasks = [
  finish({ name: 'JSX & TSX', ms: 25 }),
  finish({ name: 'Promise', ms: 1 })
]
const first = await Promise.race(tasks)
const results = await Promise.all(tasks)

function Result({ name }) {
  return <li>{name}{name === first && <strong> 一番に完了</strong>}</li>
}

const page = <ol>{results.map(name => <Result name={name} />)}</ol>
console.log(Pulse.render(page))
