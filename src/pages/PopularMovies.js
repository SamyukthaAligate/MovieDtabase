import {useEffect, useState} from 'react'
import MovieCard from '../components/MovieCard/index'

const API_KEY = '08a01284b86aefb43ff44fd8655d0fc6'

function PopularMovies() {
  const [movies, setMovies] = useState([])

  useEffect(() => {
    const getMovies = async () => {
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=en-US&page=1`,
      )
      const data = await response.json()
      setMovies(data.results)
    }

    getMovies()
  }, [])

  return (
    <div>
      <h1>Popular</h1> ✅ ONLY HERE
      {movies.map(movie => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  )
}

export default PopularMovies
