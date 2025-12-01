import { useParams, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'

export default function BookInfo() {
  const { bid } = useParams()
  const [data, setData] = useState(null)
  const [load, setLoad] = useState(true)

  useEffect(() => {
    async function getOne() {
      const r = await fetch(`https://seussology.info/api/books/${bid}`)
      const d = await r.json()
      setData(d)
      setLoad(false)
    }
    getOne()
  }, [bid])

  if (load) return <p>Loading…</p>

  return (
    <div>
      <Link to="/books">Back</Link>
      <h2>{data.title}</h2>
      <img src={data.image} alt={data.title} style={{ width: "250px", margin: "1rem 0" }} />
      <p>{data.description}</p>
    </div>
  )
}