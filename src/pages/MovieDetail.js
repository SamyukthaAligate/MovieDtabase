import {useState, useEffect} from 'react'
import {useParams} from 'react-router-dom'
import {fetchFromAPI, IMG_BASE_URL, IMG_PLACEHOLDER} from '../api'
import Loader from '../components/Loader'

function MovieDetail() {
  const {id} = useParams()
  const [movie, setMovie] = useState(null)
  const [cast, setCast] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchDetails = async () => {
      setIsLoading(true)
      setError(null)
      try {
        const moviePromise = fetchFromAPI(`/movie/${id}`)
        const creditsPromise = fetchFromAPI(`/movie/${id}/credits`)

        const [movieData, creditsData] = await Promise.all([
          moviePromise,
          creditsPromise,
        ])

        setMovie(movieData)
        setCast(creditsData.cast)
      } catch (err) {
        setError(
          err.message || 'Failed to load movie details. Please try again.',
        )
        console.error(err)
      } finally {
        setIsLoading(false)
      }
    }

    fetchDetails()
    window.scrollTo(0, 0)
  }, [id])

  if (isLoading) return <Loader />
  if (error) return <div className="status-message error-message">{error}</div>
  if (!movie) return null

  const posterUrl = movie.poster_path
    ? `${IMG_BASE_URL}${movie.poster_path}`
    : IMG_PLACEHOLDER

  const formatRuntime = minutes => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return `${hours}h ${mins}m`
  }

  return (
    <section className="movie-detail">
      <div className="movie-detail-container">
        <div className="movie-detail-poster">
          <img src={posterUrl} alt={movie.title} />
        </div>
        <div className="movie-detail-info">
          <h1>{movie.title}</h1>
          <div className="movie-detail-meta">
            <span className="rating">{movie.vote_average.toFixed(1)}</span>
            <span>{formatRuntime(movie.runtime)}</span>
            <span>{new Date(movie.release_date).getFullYear()}</span>
          </div>
          <div className="genres">
            {movie.genres.map(genre => (
              <span key={genre.id} className="genre-badge">
                {genre.name}
              </span>
            ))}
          </div>
          <div className="overview">
            <h2>Overview</h2>
            <p>{movie.overview}</p>
          </div>
        </div>
      </div>

      <div className="cast-section">
        <h2>Cast</h2>
        <div className="cast-grid">
          {cast.slice(0, 12).map(
            (
              member, // Show top 12 cast members
            ) => (
              <div key={member.cast_id} className="cast-card">
                <img
                  src={
                    member.profile_path
                      ? `${IMG_BASE_URL}${member.profile_path}`
                      : 'https://via.placeholder.com/150x225?text=No+Photo'
                  }
                  alt={member.name}
                  loading="lazy"
                />
                <div className="cast-card-info">
                  <h3>{member.name}</h3>
                  <p>{member.character}</p>
                </div>
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  )
}

export default MovieDetail
