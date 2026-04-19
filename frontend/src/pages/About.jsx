
// TODO: Create a css file; add some basic styles.

/**
 * Shows a screen to outline the features and design of the Movie Demo app.
 */
function About() {
  return (
    <div className="about">
      <h2>About TMDB Movie App</h2>
      <div className="about-section">
        <h3>Purpose</h3>
        The TMDB Movie App retrieves movie info from a database and displays movie
        poster images.  Users can search by title keyword or genre, and can flag selected
        movies as favorites.
      </div>
      <div className="about-section">
        <h3>Design</h3>
        <p>TMDB Movie App is a React web application that runs entirely in the browser.  So far,
        no server-side processing is required.</p>
        <p>add: Initial data retrieval</p>
        <p>add: Searching</p>
        <p>add: Favorites and persistence</p>
      </div>
      <div className="about-section">
        <h3>External APIs</h3>
        <p>add: TMDB info</p>
      </div>
      <div className="about-section">
        <h3>Deployment and Hosting</h3>
        <p>add: Git repository info</p>
        <p>add: AWS info</p>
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