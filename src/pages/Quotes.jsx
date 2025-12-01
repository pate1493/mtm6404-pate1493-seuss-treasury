import { useEffect, useState } from 'react'

export default function Quotes() {
  const [q, setQ] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const r = await fetch("https://seussology.info/api/quotes/random/10")
      const d = await r.json()
      setQ(d)
      setLoading(false)
    }
    load()
  }, [])

  if (loading) return <p>Loading…</p>

  return (
    <div>
      <h2>Quotes</h2>
      <ul>
        {q.map(item => (
          <li key={item.id} style={{ marginBottom: "1rem" }}>
            “{item.quote}”
            {item.book && <div style={{ fontSize: "0.9rem" }}>— {item.book}</div>}
          </li>
        ))}
      </ul>
    </div>
  )
}