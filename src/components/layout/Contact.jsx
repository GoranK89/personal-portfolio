import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [formStatus, setFormStatus] = useState({
    submitted: false,
    error: false,
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Simulate form submission (replace with actual form handling logic)
    try {
      // For demo purposes - in reality you'd send this data to a server
      console.log("Form submitted:", formData);

      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Success state
      setFormStatus({
        submitted: true,
        error: false,
        message: "Thanks! I'll get back to you soon.",
      });

      // Reset form
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      // Error state
      setFormStatus({
        submitted: true,
        error: true,
        message: "Sorry, something went wrong. Please try again.",
      });
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Let's Work Together</h2>
        <p className="section-subtitle">
          Have a project in mind? Let's bring your ideas to life.
        </p>

        <div className="contact__content">
          {/* Contact information */}
          <div className="contact__info">
            <div className="contact__card">
              <div className="contact__card-icon">
                <i className="fas fa-envelope"></i>
              </div>
              <h3>Email</h3>
              <p>hello@yourname.com</p>
              <a
                href="mailto:hello@yourname.com"
                className="contact__card-link"
              >
                Send a message
              </a>
            </div>

            <div className="contact__card">
              <div className="contact__card-icon">
                <i className="fas fa-phone"></i>
              </div>
              <h3>Phone</h3>
              <p>+123 456 7890</p>
              <a href="tel:+1234567890" className="contact__card-link">
                Call me
              </a>
            </div>

            <div className="contact__card">
              <div className="contact__card-icon">
                <i className="fas fa-video"></i>
              </div>
              <h3>Video Call</h3>
              <p>Book a consultation</p>
              <a
                href="https://calendly.com/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="contact__card-link"
              >
                Schedule a meeting
              </a>
            </div>

            <div className="contact__social">
              <h3>Connect With Me</h3>
              <div className="social-icons">
                <a
                  href="https://github.com/yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <i className="fab fa-github"></i>
                </a>
                <a
                  href="https://linkedin.com/in/yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <i className="fab fa-linkedin"></i>
                </a>
                <a
                  href="https://twitter.com/yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                >
                  <i className="fab fa-twitter"></i>
                </a>
                <a
                  href="https://instagram.com/yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <i className="fab fa-instagram"></i>
                </a>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="contact__form-container">
            <form className="contact__form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="What's this about?"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Tell me about your project..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary btn-submit">
                Send Message
              </button>

              {formStatus.submitted && (
                <div
                  className={`form-message ${
                    formStatus.error ? "error" : "success"
                  }`}
                >
                  {formStatus.message}
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Final CTA */}
        <div className="contact__cta">
          <h3>Ready to get started?</h3>
          <p>
            Whether you have a question about a project, pricing, or just want
            to say hello - I'd love to hear from you.
          </p>
          <a
            href="https://calendly.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-large btn-primary"
          >
            Book a 30-Minute Free Consultation
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
