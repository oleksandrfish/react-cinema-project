import { NavLink } from 'react-router-dom'

export default function Header() {
  return (
    <header className="header">
      <nav className="nav container">
        <div style={{fontWeight:700}}>🎬 Cinema</div>
        <NavLink to="/" className={({isActive}) => isActive ? 'active' : ''}>Головна</NavLink>
        <NavLink to="/sessions" className={({isActive}) => isActive ? 'active' : ''}>Сеанси</NavLink>
        <NavLink to="/favorites" className={({isActive}) => isActive ? 'active' : ''}>Обране</NavLink>
        <div style={{marginLeft:'auto'}}>
          <NavLink to="/admin" className={({isActive}) => isActive ? 'active' : ''}>Адмін</NavLink>
        </div>
      </nav>
    </header>
  )
}
