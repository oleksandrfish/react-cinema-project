import { useFavorites } from '../context/FavoritesContext'

export default function SessionCard({ session, movieTitle }) {
  const { favSessions, toggleSession } = useFavorites()
  const isFav = favSessions.includes(session.id)
  return (
    <div className="card">
      <div className="content">
        <h3 style={{margin:0, fontSize:18}}>{movieTitle}</h3>
        <p className="badge">{session.date} • {session.time} • Зал {session.hall}</p>
        <p style={{margin:0, color:'var(--muted)'}}>Мова: {session.lang} • Формат: {session.format}</p>
        <div style={{display:'flex', gap:8, marginTop:8}}>
          <button className="btn primary" onClick={() => alert('Тут може бути купівля квитків 🙂')}>Купити</button>
          <button className="btn ghost" onClick={() => toggleSession(session.id)}>{isFav ? 'В обраному' : 'До обраного'}</button>
        </div>
      </div>
    </div>
  )
}
