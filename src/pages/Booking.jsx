import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Booking() {
  const location = useLocation();
  const navigate = useNavigate();
  const { movie, session } = (location.state || {});
  useEffect(() => {
    if (!movie || !session) {

    }
  }, [movie, session]);


  const rows = 5;
  const cols = 6;
  const total = rows * cols;


  const [occupied, setOccupied] = useState(new Set());
  const [selected, setSelected] = useState(new Set());

  useEffect(() => {
    const raw = JSON.parse(localStorage.getItem("bookings") || "[]");
    const occ = new Set();
    raw.forEach(b => {
      if (!movie || !session) return;
      if ((b.movie.imdbID || b.movie.localId) === (movie.imdbID || movie.localId) && b.session.iso === session.iso) {
        (b.seats || []).forEach(s => occ.add(s));
      }
    });
    setOccupied(occ);
  }, [movie, session]);

  const seatId = (r, c) => `R${r}C${c}`;

  const toggleSeat = (id) => {
    if (occupied.has(id)) return;
    const s = new Set(selected);
    if (s.has(id)) s.delete(id);
    else s.add(id);
    setSelected(s);
  };

  const confirm = () => {
    if (!movie || !session) {
      alert("Нема даних для бронювання.");
      navigate("/");
      return;
    }
    if (selected.size === 0) {
      alert("Оберіть хоча б одне місце.");
      return;
    }
    const bookings = JSON.parse(localStorage.getItem("bookings") || "[]");
    const newBooking = {
      id: `bk_${Date.now()}`,
      movie,
      session,
      seats: Array.from(selected),
      createdAt: new Date().toISOString(),
    };
    bookings.push(newBooking);
    localStorage.setItem("bookings", JSON.stringify(bookings));
    alert("Бронювання підтверджено!");
    navigate("/bookings");
  };

  if (!movie || !session) {
    return (
      <div className="page info">
        <p>Щоб забронювати, відкрий сторінку фільму і вибери сеанс.</p>
      </div>
    );
  }

  return (
    <div className="page booking">
      <h2>Бронювання: {movie.Title}</h2>
      <div className="booking-header">
        <div>{session.date}</div>
        <div>{session.time}</div>
      </div>

      <div className="seats-grid">
        {Array.from({ length: rows }).map((_, r) => (
          <div key={r} className="seat-row">
            {Array.from({ length: cols }).map((_, c) => {
              const id = seatId(r+1, c+1);
              const isOccupied = occupied.has(id);
              const isSelected = selected.has(id);
              return (
                <button
                  key={c}
                  className={`seat ${isOccupied ? "occupied" : ""} ${isSelected ? "selected" : ""}`}
                  onClick={() => toggleSeat(id)}
                  disabled={isOccupied}
                >
                  {r+1}-{c+1}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div className="booking-actions">
        <div>Обрано місць: {selected.size}</div>
        <div>
          <button className="btn" onClick={confirm}>Підтвердити бронювання</button>
        </div>
      </div>
    </div>
  );
}
