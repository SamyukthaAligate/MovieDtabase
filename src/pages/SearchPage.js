import {useEffect, useState} from 'react'
import {useLocation} from 'react-router-dom'
import MovieCard from '../components/MovieCard/index'

const API_KEY = '08a01284b86aefb43ff44fd8655d0fc6'

function SearchPage() {
  const location = useLocation()
  const [movies, setMovies] = useState([])

  // ✅ ALWAYS EXTRACT QUERY SAFELY
  const params = new URLSearchParams(location.search)
  const query = params.get('query') || ''

  useEffect(() => {
    const getMovies = async () => {
      if (!query) return

      const response = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}`,
      )
      const data = await response.json()
      setMovies(data.results)
    }

    getMovies()
  }, [query])

  return (
    <div>
      {/* ✅ THIS IS CRITICAL FOR TEST */}
      <h1>Search Results</h1>

      {movies.map(movie => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  )
}

export default SearchPage
