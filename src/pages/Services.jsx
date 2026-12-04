import { Link } from "react-router-dom";

function Services() {
  const services = [
    {
      title: "Wedding Photography",
      description: "Preserving the beautiful memories of your special day.",
      image: "/image/Wedding.jpg"
    },
    {
      title: "Event Coverage",
      description: "Capturing meaningful moments from your special events.",
      image: "/image/Event.jpg"
    },
    {
      title: "Graduation Photography",
      description: "Celebrating your achievements through timeless portraits.",
      image: "/image/Graduation.png"
    },
    {
      title: "Portrait Photography",
      description: "Creative portraits that express your personality.",
      image: "/image/Portrait.jpg"
    },
    {
      title: "Video Production",
      description: "Turning stories and ideas into creative videos.",
      image: "/image/video.png"
    },
    {
      title: "Product Photography",
      description: "Showcasing products through professional photography.",
      image: "/image/Product.jpg"
    }
  ];

  return (
    <main className="services-page">
      <section className="services-hero">
        <p>WHAT WE OFFER</p>
        <h1>Our Services</h1>
        <span>Creative photography and videography for every occasion.</span>
      </section>

      <section className="services-list">
        <div className="services-grid">
          {services.map((service, index) => (
            <Link
            to={`/services/${service.title
                .toLowerCase()
                .replaceAll(" ", "-")}`}
            className="service-card"
            key={index}
            >
            <img src={service.image} alt={service.title} />

            <div className="service-card-content">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="service-view-more">View Gallery →</span>
            </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Services;
