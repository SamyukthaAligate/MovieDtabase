import {Link} from 'react-router-dom'

function MovieCard({movie}) {
  return (
    <div>
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
      />

      <p>{movie.title}</p>
      <p>{movie.vote_average}</p>

      <Link to={`/movie/${movie.id}`}>
        <button type="submit">View Details</button>
      </Link>
    </div>
  )
}

export default MovieCard
