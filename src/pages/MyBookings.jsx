import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    setBookings(JSON.parse(localStorage.getItem("bookings") || "[]"));
  }, []);

  const cancel = (id) => {
    if (!confirm("Видалити бронювання?")) return;
    const filtered = bookings.filter(b => b.id !== id);
    setBookings(filtered);
    localStorage.setItem("bookings", JSON.stringify(filtered));
  };

  if (bookings.length === 0) return <div className="page info">У тебе ще немає бронювань.</div>;

  return (
    <div className="page">
      <h2>Мої бронювання</h2>
      <div className="bookings-list">
        {bookings.map(b => (
          <div key={b.id} className="booking-item">
            <div>
              <strong>{b.movie.Title}</strong>
              <div>{b.session.date} — {b.session.time}</div>
              <div>Місця: {b.seats.join(", ")}</div>
              <div>Створено: {new Date(b.createdAt).toLocaleString()}</div>
            </div>
            <div>
              <button className="btn small" onClick={() => navigate(`/movie/${b.movie.imdbID || b.movie.localId}`, { state: { movie: b.movie } })}>Перейти</button>
              <button className="btn small danger" onClick={() => cancel(b.id)}>Відмінити</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
