import {Link} from 'react-router-dom'
import {IMAGE_BASE_URL} from '../api' // add .js extension here
import './MovieCard.css' // Make sure MovieCard.css exists

export default function MovieCard({movie}) {
  return (
    <div className="movie-card">
      <img src={`${IMAGE_BASE_URL}${movie.poster_path}`} alt={movie.title} />
      <h3>{movie.title}</h3>
      <p>Rating: {movie.vote_average}</p>
      <Link to={`/movie/${movie.id}`}>
        <button type="button">View Details</button>
      </Link>
    </div>
  )
}
