import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Books() {
  const [list, setList] = useState([])
  const [wait, setWait] = useState(true)

  useEffect(() => {
    async function load() {
      const r = await fetch("https://seussology.info/api/books")
      const d = await r.json()
      setList(d)
      setWait(false)
    }
    load()
  }, [])

  if (wait) return <p>Loading…</p>

  return (
    <div>
      <h2>Books</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, 150px)", gap: "1rem" }}>
        {list.map(b => (
          <Link key={b.id} to={`/books/${b.id}`} style={{ textDecoration: "none", color: "black" }}>
            <img src={b.image} alt={b.title} style={{ width: "100%", height: "auto" }} />
            <p>{b.title}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}