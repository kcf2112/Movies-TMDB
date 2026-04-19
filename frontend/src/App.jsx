import { Routes, Route } from 'react-router-dom';
import { useState } from 'react';
//import reactLogo from './assets/react.svg'
//import viteLogo from './assets/vite.svg'
//import heroImg from './assets/hero.png'

import './css/App.css';
import About from './pages/About';
import Favorites from './pages/Favorites';
import Home from './pages/Home';
import { MovieProvider } from './contexts/MovieContext';
import NavBar from './components/NavBar';

function App() {
  const [count, setCount] = useState(0);
  const movieNum = 2;

  return (
    <MovieProvider>
      <NavBar />
      <main className="main-contnent">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </MovieProvider>
  )
}

export default App
