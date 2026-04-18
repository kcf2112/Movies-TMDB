import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import { getPopularMovies, searchMovies } from "../services/api";
import '../css/Home.css';

/**
 * Shows a display of all available movies.  Also provides a search capability.
 * 
 */
function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        const popularMovies = await getPopularMovies();
        setMovies(popularMovies);
      }
      catch (err) {
        console.log(err);
        setError("Failed to load movies...");
      }
      finally {
        setLoading(false);
      }
    };
    loadPopularMovies();

  }, []); // Empty array means run once at render.

  const handleSearch = async (event) => {
    event.preventDefault(); // Don't clear search field.
    if (!searchQuery.trim()) {
      return;
    }
    if (loading) {
      return;
    }
    // alert("query: " + searchQuery);

    try {
      const searchResults = await searchMovies(searchQuery);
      setMovies(searchResults);
      setError(null);
    }
    catch (err) {
      console.log(err);
      setError("Failed to search movies...");
    }
    finally {
      setLoading(false);
    }

    // setSearchQuery("");
  };

  return <div className="home">
    <form className="search-form" onSubmit={handleSearch}>
      <input
        className="search-input"
        type="text"
        placeholder="Search for movies..."
        value={searchQuery}
        onChange={(event) => setSearchQuery(event.target.value)}
      />
      <button type="submit" className="submit-btn">Search</button>
    </form>
    {error && <div className="error-message">{error}</div>}
    {loading
      ? <div className="loading">Loading...</div>
      : <div className="movies-grid">
        {movies.map(
          (currMovie) =>
            // currMovie.title.toLowerCase().startsWith(searchQuery) && // Filtering. 
            <MovieCard movie={currMovie} key={currMovie.id} />
        )}
      </div>
    }
  </div>
}

export default Home;
