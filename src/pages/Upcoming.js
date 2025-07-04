import {useEffect, useState} from 'react'
import {getUpcomingMovies} from '../api'
import MovieGrid from '../components/MovieGrid'

export default function Upcoming() {
  const [movies, setMovies] = useState([])

  useEffect(() => {
    fetch(getUpcomingMovies())
      .then(res => res.json())
      .then(data => setMovies(data.results))
  }, [])

  return (
    <div>
      <h2>Upcoming Movies</h2>
      <MovieGrid movies={movies} />
    </div>
  )
}
