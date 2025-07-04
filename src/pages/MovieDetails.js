import {useParams} from 'react-router-dom'
import {useEffect, useState} from 'react'
import {getMovieDetails, getMovieCast, IMAGE_BASE_URL} from '../api'

export default function MovieDetails() {
  const {id} = useParams()
  const [details, setDetails] = useState(null)
  const [cast, setCast] = useState([])

  useEffect(() => {
    fetch(getMovieDetails(id))
      .then(res => res.json())
      .then(setDetails)
    fetch(getMovieCast(id))
      .then(res => res.json())
      .then(data => setCast(data.cast))
  }, [id])

  if (!details) return <p>Loading...</p>

  return (
    <div className="movie-details">
      <img
        src={`${IMAGE_BASE_URL}${details.poster_path}`}
        alt={details.title}
      />
      <h2>{details.title}</h2>
      <p>Rating: {details.vote_average}</p>
      <p>Runtime: {details.runtime} mins</p>
      <p>Genres: {details.genres.map(g => g.name).join(', ')}</p>
      <p>Release Date: {details.release_date}</p>
      <p>{details.overview}</p>

      <h3>Cast</h3>
      <div className="cast-grid">
        {cast.map(c => (
          <div key={c.cast_id} className="cast-card">
            <img src={`${IMAGE_BASE_URL}${c.profile_path}`} alt={c.name} />
            <p>{c.name}</p>
            <p>as {c.character}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
