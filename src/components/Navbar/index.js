import {useState} from 'react'
import {Link, useHistory} from 'react-router-dom'

function Navbar() {
  const [query, setQuery] = useState('')
  const history = useHistory()

  const handleSearch = e => {
    e.preventDefault()
    if (query.trim()) {
      history.push(`/search?query=${query.trim()}`)
    }
  }

  return (
    <nav>
      <h1>movieDB</h1>

      {/* ✅ FIXED */}
      <Link to="/">Home</Link>

      <Link to="/top-rated">Top Rated</Link>
      <Link to="/upcoming">Upcoming</Link>

      <form onSubmit={handleSearch}>
        <input value={query} onChange={e => setQuery(e.target.value)} />
        <input value={query} onChange={e => setQuery(e.target.value)} />
      </form>
    </nav>
  )
}

export default Navbar
