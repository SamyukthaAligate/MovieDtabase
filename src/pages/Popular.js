import {useEffect, useState} from 'react'

import {getPopularMovies} from '../api'
import MovieGrid from '../components/MovieGrid'

export default function Popular() {
  const [movies, setMovies] = useState([])

  useEffect(() => {
    fetch(getPopularMovies())
      .then(res => res.json())
      .then(data => setMovies(data.results))
  }, [])

  return (
    <div>
      <h2>Popular Movies</h2>
      <MovieGrid movies={movies} />
    </div>
  )
}
