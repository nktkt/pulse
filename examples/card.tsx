type User = { name: string; tags: string[] }

function Card({ name, tags }: User) {
  return (
    <article className="card">
      <h1>こんにちは、{name}！</h1>
      {tags.length > 0 && (
        <ul>{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
      )}
    </article>
  )
}

const name = process.argv[2] ?? 'Ada & Ken'
const page = <><Card name={name} tags={['Blood', 'TSX']} /><hr /></>
console.log(Pulse.render(page))
