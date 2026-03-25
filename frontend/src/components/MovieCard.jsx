import { useMovieContext } from '../contexts/MovieContext';
import '../css/MovieCard.css';

/**
 * Builds a card component that displays various data points
 * about a particular movie: poster image, title, date, etc.
 * @param {} movie info object
 */
function MovieCard({ movie }) {
  const { isFavorite, addToFavorites, removeFromFavorites } = useMovieContext();
  const favorite = isFavorite(movie.id);


  function onFavoriteClick(evt) {
    //alert("Fave click")
    evt.preventDefault();
    if (favorite) {
      removeFromFavorites(movie.id)
    }
    else {
      addToFavorites(movie)
    }
  }

  return <div className="movie-card">
    <div className="movie-poster">
      <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
      <div className="movie-overlay">
        <button className={`favorite-btn ${favorite ? "active" : ""}`} onClick={onFavoriteClick}>
          &#9825;
        </button>
      </div>
    </div>
    <div className="movie-info">
      <h3>{movie.title}</h3>
      <p>{movie.release_date?.split("-")[0]}</p>
    </div>
  </div>
}

export default MovieCard