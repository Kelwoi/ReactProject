import { NavLink } from 'react-router-dom';

const Sidebar = () => (
  <nav className="sidebar">
    <h2>🎬 Меню</h2>
    <NavLink end to="/" className="nav-item">🏠 Головна</NavLink>

    <h3>Жанри</h3>
    <NavLink to="/genre/action"   className="nav-item">⚔️ Бойовик</NavLink>
    <NavLink to="/genre/comedy"   className="nav-item">😂 Комедія</NavLink>
    <NavLink to="/genre/drama"    className="nav-item">🎭 Драма</NavLink>
    <NavLink to="/genre/fantasy"  className="nav-item">🧙‍♂️ Фентезі</NavLink>
    <NavLink to="/genre/horror"   className="nav-item">👻 Жахи</NavLink>
    <NavLink to="/genre/scifi"    className="nav-item">🚀 Sci‑Fi</NavLink>
  </nav>
);

export default Sidebar;
