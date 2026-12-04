
import { useState } from "react";
import { validateInquiry } from "../utils/validation";

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

 function handleSubmit(event) {
  event.preventDefault();

  const formData = new FormData(event.target);

  const name = formData.get("name");
  const email = formData.get("email");
  const service = formData.get("service");
  const message = formData.get("message");

  const validationErrors = validateInquiry(
    name,
    email,
    service,
    message
  );

  setErrors(validationErrors);

  if (Object.keys(validationErrors).length > 0) {
    setSubmitted(false);
    return;
  }

  setSubmitted(true);
  event.target.reset();
}

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <p>LET'S CONNECT</p>
        <h1>Contact Us</h1>
        <span>
          Have an event or special moment to capture?
          We'd love to hear from you.
        </span>
      </section>

      <section className="contact-content">
        <div className="contact-info">
          <p className="contact-label">GET IN TOUCH</p>
          <h2>Let's Create Something Timeless.</h2>

          <p>
            Tell us about your plans, and let us help
            preserve your special moments through
            photography and videography.
          </p>

          <div className="contact-details">
            <h3>Email</h3>
            <p>timelesstalesstudio@gmai.com</p>

            <h3>Location</h3>
            <p>Isabel, Leyte, Philippines</p>

            <h3>Business</h3>
            <p>Timeless Tales Studio</p>
          </div>
        </div>

        <div className="contact-form-container">
          <h2>Send an Inquiry</h2>

          {submitted && (
            <p className="success-message">
              Thank you! Your inquiry has been submitted successfully.
            </p>
          )}

          
          <form onSubmit={handleSubmit}>
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your full name"
              required
            />
            {errors.name && (
              <p className="error-message">{errors.name}</p>
            )}

            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              required
            />
            {errors.email && (
              <p className="error-message">{errors.email}</p>
            )}

            <label htmlFor="service">Interested Service</label>
            <select
              id="service"
              name="service"
              required
              defaultValue=""
            >
              <option value="" disabled>
                Select a service
              </option>
              <option>Wedding Photography</option>
              <option>Event Coverage</option>
              <option>Graduation Photography</option>
              <option>Portrait Photography</option>
              <option>Video Production</option>
              <option>Product Photography</option>
            </select>
            {errors.service && (
              <p className="error-message">{errors.service}</p>
            )}

            <label htmlFor="message">Your Message</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Tell us about your event or inquiry..."
              required
            ></textarea>
            {errors.message && (
              <p className="error-message">{errors.message}</p>
            )}

            <button type="submit" className="contact-submit">
              Submit Inquiry
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Contact;
