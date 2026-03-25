
const API_KEY = "e3f7132eef91f6cc2fd95fd47102c10a";
const BASE_URL = "https://api.themoviedb.org/3"

/** 
 * TMDB Read access token:
 * (not sure when this is used)
 * eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlM2Y3MTMyZWVmOTFmNmNjMmZkOTVmZDQ3MTAyYzEwYSIsIm5iZiI6MTc3NDE5ODA0NC4zLCJzdWIiOiI2OWMwMWQxYzQwNmRmOGE4ZDlkMzQ2ZDEiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.Gq4DQa-nwt9Ycfj81VOZlN7ZaNeYPpi2Ub2eAHpnugA
 * 
 * TMDB API key
 * (used in all data requests)
 * e3f7132eef91f6cc2fd95fd47102c10a
 * 
 * Query for list of movie genres (TV shows are different).
 * https://api.themoviedb.org/3/genre/movie/list?api_key=e3f7132eef91f6cc2fd95fd47102c10a&language=en-US
 */

export const getPopularMovies = async () => {
  const response =
    await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
  const data = await response.json();
  return data.results;
};

export const searchMovies = async (searchParams) => {
  console.log(encodeURIComponent(searchParams));
  const searchUrl = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(searchParams)}`
  const response =
    await fetch(searchUrl);
  console.log("searchUrl: " + searchUrl);
  const data = await response.json();
  console.log("searchResults: " + data.toString());
  return data.results;
};

