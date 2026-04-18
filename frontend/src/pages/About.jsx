

/**
 * Shows a screen to outline the features and design of the Movie Demo app.
 */
function About() {
  return (
    <div className="about">
      <h2>Movie Demo App</h2>
      <div className="about-section">
        <h3>Purpose</h3>
        The Movie Demo app retrieves movie info from a database and displays movie
        poster images.  Users can search by title keyword, genre, and flag selected
        movies as favorites.
      </div>
      <div className="about-section">
        <h3>Design</h3>
        <p>Movie Demo is a React web application that runs entirely in the browser.  So far,
        no server-side processing is required.</p>
        <p>Initial data retrieval</p>
        <p>Searching</p>
        <p>Favorites and persistence</p>
      </div>
      <div className="about-section">
        <h3>External APIs</h3>
        <p>TMDB</p>
      </div>
      <div className="about-section">
        <h3>Deployment and Hosting</h3>
        <p></p>
        <p></p>
        <p></p>
      </div>
      <div className="about-section">
        <h3>Future Enhancements</h3>
        <p>database</p>
        <p>user registration and authorizatation</p>
      </div>
    </div>
  );
}

export default About;