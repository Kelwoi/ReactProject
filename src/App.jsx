import React from "react";
import { Routes, Route, Outlet } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import AddMovie from "./pages/AddMovie";
import Favorites from "./pages/Favorites";
import Booking from "./pages/Booking";
import MyBookings from "./pages/MyBookings";

export default function App() {
  return (
    <div className="app-root">
      <Sidebar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/add" element={<AddMovie />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/bookings" element={<MyBookings />} />
          <Route path="*" element={<div style={{padding:20}}>Not found</div>} />
        </Routes>
        <Outlet />
      </main>
    </div>
  );
}
