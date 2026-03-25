
import { createContext, useContext, useEffect, useState } from "react";

const MovieContext = createContext();

export const useMovieContext = () => useContext(MovieContext);

/**
 * See youtube video "React 19 Tutorial - 34 - Context and useContext Hook"
 * for a good discussion of this feature.  
 * This MovieProvider example seems fairly advanced.
 * The youtube video mentioned above provides a simpler example. But it has a 
 * follow-on video that is more realistic.
 */
export const MovieProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const storedFavs = localStorage.getItem("favorites"); // Returns string.
    if (storedFavs) {
      setFavorites(JSON.parse(storedFavs));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const addToFavorites = (movie) => {
    setFavorites(prev => [...prev, movie]);
  }

  const removeFromFavorites = (movieId) => {
    setFavorites(prev => prev.filter(movie => movie.id !== movieId));
  }

  const isFavorite = (movieId) => {
    return favorites.some(movie => movie.id === movieId);
  }

  // This value object is returned when useMovieContext() is called.
  const movieContextValues = {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite
  };

  return <MovieContext.Provider value={movieContextValues}>
    {children}
  </MovieContext.Provider>
}
