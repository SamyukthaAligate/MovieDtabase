import {useSearchParams} from 'react-router-dom'
import {useEffect, useState} from 'react'
import {getSearchedMovies} from '../api'
import MovieGrid from '../components/MovieGrid'

export default function SearchResults() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('query')
  const [results, setResults] = useState([])

  useEffect(() => {
    if (query)
      fetch(getSearchedMovies(query))
        .then(res => res.json())
        .then(data => setResults(data.results))
  }, [query])

  return (
    <div>
      <h2>Search Results for: {query}</h2>
      <MovieGrid movies={results} />
    </div>
  )
}
