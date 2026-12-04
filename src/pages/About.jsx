
function About() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <p>GET TO KNOW US</p>
        <h1>About Timeless Tales Studio</h1>
        <span>
          Every photograph tells a story. Every moment deserves
          to be remembered.
        </span>
      </section>

      <section className="about-content">
        <div className="about-logo">
          <img
            src="/image/logo.png"
            alt="TTS_logo"
          />
          <h3>Timeless Tales Studio</h3>
        </div>

        <div className="about-text">
          <p className="about-label">OUR STORY</p>
          <h2>Capturing Moments, Creating Memories</h2>

          <p>
            Timeless Tales Studio is a photography and
            videography team dedicated to capturing meaningful
            moments and turning them into lasting memories.
          </p>

          <p>
            From weddings and special events to portraits and
            creative video productions, we aim to preserve
            every story through creativity and passion.
          </p>
        </div>
      </section>

      <section className="about-mission">
        <div>
          <h2>Our Mission</h2>
          <p>
            To capture genuine emotions and meaningful moments
            through creative photography and videography.
          </p>
        </div>

        <div>
          <h2>Our Vision</h2>
          <p>
            To become a trusted creative team known for
            preserving timeless stories and unforgettable memories.
          </p>
        </div>
      </section>
    </main>
  );
}

export default About;
