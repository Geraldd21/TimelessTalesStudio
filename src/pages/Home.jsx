
import { Link } from "react-router-dom";
import ServiceCard from "../components/ServiceCard";

function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <p className="hero-subtitle">
            TIMELESS TALES STUDIO
          </p>

          <h1>
            Every Moment Deserves to Be Timeless.
          </h1>

          <p className="internal-css">
            Capturing life's beautiful stories through
            photography and videography.
          </p>

          <div className="hero-buttons">
            <Link to="/services" className="btn-primary">
              Explore Our Services
            </Link>

            <Link to="/packages" className="btn-secondary">
              View Packages
            </Link>
          </div>
        </div>
      </section>

      <section className="featured-services">
        <div className="services-heading">
            <p>WHAT WE OFFER</p>
            <h2>Our Featured Services</h2>
            <span>
                Creative photography and videography for every occasion.
            </span>
        </div>

        <div className="services-grid"> 
             <ServiceCard
            title="Wedding Photography"
            description="Preserving the beautiful memories of your special day."
            image="/image/Wedding.jpg"
          />

          <ServiceCard
            title="Event Coverage"
            description="Capturing meaningful moments from your special events."
            image="/image/Event.jpg"
          />

          <ServiceCard
            title="Graduation Photography"
            description="Celebrating your achievements through timeless portraits."
            image="/image/Graduation.png"
          />

          <ServiceCard
            title="Portrait Photography"
            description="Creative portraits that express your personality."
            image="/image/Portrait.jpg"
          />
        </div>
        <div className="services-button">
          <Link to="/services" className="btn-primary">
            View All Services
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;
