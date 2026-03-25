import MovieCard from '../components/MovieCard';
import { useMovieContext } from "../contexts/MovieContext";
import '../css/Favorites.css';

/**
 * Shows a display of user-specified favorite movies.
 */
function Favorites() {
  const { favorites } = useMovieContext();

  if (favorites) {
    return (
      <div className="favorites">
        <h2>Your Favorites</h2>
        <div className="movies-grid">
          {favorites.map(
            (currMovie) =>
              <MovieCard movie={currMovie} key={currMovie.id} />
          )}
        </div>
      </div>
    );
  }

  return <div className="favorites-empty">
    <h2>No favorite movies yet</h2>
    <p>Start adding movies to your favorites and they will appear here</p>
  </div>
}

export default Favorites;