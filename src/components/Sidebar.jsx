import React from "react";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">🎬 MovieBox</div>
      <nav className="nav">
        <NavLink to="/" end className="nav-link">🏠 Головна</NavLink>
        <NavLink to="/favorites" className="nav-link">💚 Обрані</NavLink>
        <NavLink to="/add" className="nav-link">➕ Додати фільм</NavLink>
        <NavLink to="/bookings" className="nav-link">🎟️ Мої бронювання</NavLink>
      </nav>

      <div className="sidebar-footer">
        <small>OMDb-powered</small>
      </div>
    </aside>
  );
}
