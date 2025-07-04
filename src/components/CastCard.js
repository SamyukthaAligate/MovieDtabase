// components/CastCard.js
export default function CastCard({actor}) {
  return (
    <div className="cast-card">
      <img
        src={`https://image.tmdb.org/t/p/w200${actor.profile_path}`}
        alt={actor.name}
      />
      <h4>{actor.name}</h4>
      <p>as {actor.character}</p>
    </div>
  )
}
