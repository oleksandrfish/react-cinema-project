import { Link } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext'

export default function MovieCard({ movie }) {
  const { favMovies, toggleMovie } = useFavorites()
  const isFav = favMovies.includes(movie.id)
  return (
    <div className="card">
      <img src={movie.poster} alt={movie.title} />
      <div className="content">
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <h3 style={{margin:0, fontSize:18}}>{movie.title}</h3>
          <span className="badge">⭐ {movie.rating}</span>
        </div>
        <p style={{margin:0, color:'var(--muted)'}}>{movie.genre} • {movie.year}</p>
        <p style={{margin:'6px 0 12px', fontSize:14}}>{movie.description.slice(0, 100)}...</p>
        <div style={{display:'flex', gap:8}}>
          <Link className="btn primary" to={`/movie/${movie.id}`}>Детальніше</Link>
          <button className="btn ghost" onClick={() => toggleMovie(movie.id)}>{isFav ? 'В обраному' : 'До обраного'}</button>
        </div>
      </div>
    </div>
  )
}
