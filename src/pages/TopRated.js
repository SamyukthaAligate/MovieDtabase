import {useState, useEffect} from 'react'
import {getTopRatedMovies} from '../api' // add .js extension here
import MovieGrid from '../components/MovieGrid' // add .js extension here

export default function TopRated() {
  const [movies, setMovies] = useState([])

  useEffect(() => {
    fetch(getTopRatedMovies())
      .then(res => res.json())
      .then(data => setMovies(data.results))
  }, [])

  return (
    <div>
      <h2>Top Rated Movies</h2>
      <MovieGrid movies={movies} />
    </div>
  )
}
