import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Genre from './pages/Genre';
import './index.css';
import MovieDetail from './pages/MovieDetail';





const App = () => (
  <BrowserRouter>
    <Sidebar />
    <main className="main-area">
      <Routes>
      <Route path="/movie/:id" element={<MovieDetail />} />
        <Route path="/"         element={<Home />} />
        <Route path="/genre/:genreName" element={<Genre />} />
        <Route path="*"         element={<p>Сторінку не знайдено</p>} />
      </Routes>
    </main>
  </BrowserRouter>
);

export default App;
