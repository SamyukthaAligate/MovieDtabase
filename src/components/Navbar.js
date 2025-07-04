import {Link, useNavigate} from 'react-router-dom'
import {useState} from 'react'
import './Navbar.css'

export default function Navbar() {
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  const handleSearch = () => {
    if (search.trim()) navigate(`/search?query=${search}`)
  }

  return (
    <nav className="navbar">
      <h1 className="logo">movieDB</h1>
      <div className="nav-links">
        <Link to="/">Popular</Link>
        <Link to="/top-rated">Top Rated</Link>
        <Link to="/upcoming">Upcoming</Link>
      </div>
      <div className="search-bar">
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search..."
        />
        <button type="button" onClick={handleSearch} className="search-button">
          ......Search......
        </button>
      </div>
    </nav>
  )
}
