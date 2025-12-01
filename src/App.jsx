import { Routes, Route, Link } from 'react-router-dom'
import Books from './pages/Books'
import BookInfo from './pages/BookInfo'
import Quotes from './pages/Quotes'

export default function App() {
  return (
    <div>
      <nav style={{ padding: "1rem", borderBottom: "1px solid #ccc" }}>
        <Link to="/books" style={{ marginRight: "1rem" }}>Books</Link>
        <Link to="/quotes">Quotes</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Books />} />
        <Route path="/books" element={<Books />} />
        <Route path="/books/:bid" element={<BookInfo />} />
        <Route path="/quotes" element={<Quotes />} />
      </Routes>
    </div>
  )
}