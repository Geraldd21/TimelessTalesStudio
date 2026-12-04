
import { Link } from "react-router-dom";

function Packages() {
  const packages = [
    {
      name: "Essential Package",
      label: "STARTER",
      description: "Perfect for simple and intimate occasions.",
      inclusions: [
        "Photography Coverage",
        "Professional Photo Editing",
        "Digital Photo Copies",
        "Online Photo Gallery"
      ],
      price: "Inquire for ₱5,000 - ₱10,000"
    },
    {
      name: "Classic Package",
      label: "POPULAR",
      description: "A complete package for memorable occasions.",
      inclusions: [
        "Photography Coverage",
        "Videography Coverage",
        "Professional Photo Editing",
        "Edited Event Highlights",
        "Digital Photo Copies"
      ],
      price: "Inquire for ₱10,000 - ₱20,000"
    },
    {
      name: "Premium Package",
      label: "PREMIUM",
      description: "For those who want a complete experience.",
      inclusions: [
        "Full Photography Coverage",
        "Full Videography Coverage",
        "Professional Photo Editing",
        "Cinematic Highlight Video",
        "Digital Photo Copies",
        "Online Photo Gallery"
      ],
      price: "Inquire for ₱20,000 - ₱50,000"
    }
  ];

  return (
    <main className="packages-page">
      <section className="packages-hero">
        <p>INVEST IN YOUR MEMORIES</p>
        <h1>Our Packages</h1>
        <span>
          Choose the perfect package for your special moments.
        </span>
      </section>

      <section className="packages-content">
        <div className="section-heading">
          <p>OUR PRICING</p>
          <h2>Find Your Perfect Package</h2>
          <span>
            Quality photography and videography for every occasion.
          </span>
        </div>

        <div className="packages-grid">
          {packages.map((item, index) => (
            <div className="package-card" key={index}>
              <span className="package-label">{item.label}</span>

              <h3>{item.name}</h3>

              <p className="package-description">
                {item.description}
              </p>

              <h2 className="package-price">{item.price}</h2>

              <div className="package-inclusions">
                <h4>Package Inclusions</h4>

                <ul>
                  {item.inclusions.map((inclusion, i) => (
                    <li key={i}>✓ {inclusion}</li>
                  ))}
                </ul>
              </div>

              <Link to="/contact" className="package-button">
                Inquire Now
              </Link>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Packages;
