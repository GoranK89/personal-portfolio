import { useState } from "react";

const services = [
  {
    id: 1,
    icon: "fas fa-globe",
    title: "Custom Website Development",
    description:
      "Responsive, fast-loading websites built with modern technologies that convert visitors into customers.",
    benefits: [
      "Mobile-optimized, responsive design",
      "Search engine optimized structure",
      "Fast load times & performance",
      "User-friendly navigation",
    ],
  },
  {
    id: 2,
    icon: "fas fa-store",
    title: "E-commerce Solutions",
    description:
      "End-to-end online stores that drive sales with seamless shopping experiences and secure payment processing.",
    benefits: [
      "Product catalog management",
      "Secure payment integration",
      "Inventory tracking",
      "Mobile shopping experience",
    ],
  },
  {
    id: 3,
    icon: "fas fa-mobile-alt",
    title: "Mobile App Development",
    description:
      "Native and cross-platform mobile applications that engage users and extend your brand's reach.",
    benefits: [
      "iOS & Android compatibility",
      "Intuitive user experience",
      "Offline functionality",
      "Push notification systems",
    ],
  },
  {
    id: 4,
    icon: "fas fa-code",
    title: "Frontend Development",
    description:
      "Rich, interactive user interfaces built with React and modern JavaScript for exceptional user experiences.",
    benefits: [
      "Interactive UI components",
      "Animation & micro-interactions",
      "State management",
      "Performance optimization",
    ],
  },
  {
    id: 5,
    icon: "fas fa-server",
    title: "Backend Development",
    description:
      "Robust server-side solutions that handle your business logic, data storage, and API needs.",
    benefits: [
      "Secure authentication systems",
      "Database design & optimization",
      "API development",
      "Cloud deployment",
    ],
  },
  {
    id: 6,
    icon: "fas fa-paint-brush",
    title: "UI/UX Design",
    description:
      "User-centered design that balances beautiful aesthetics with functional interfaces that drive conversions.",
    benefits: [
      "User research & personas",
      "Wireframing & prototyping",
      "Visual design & branding",
      "Usability testing",
    ],
  },
];

const Services = () => {
  const [activeService, setActiveService] = useState(null);

  const toggleService = (id) => {
    setActiveService(activeService === id ? null : id);
  };

  return (
    <section id="services" className="services">
      <div className="container">
        <div className="services__header">
          <h2 className="section-title">My Services</h2>
          <p className="section-subtitle">
            Here's how I can help bring your digital vision to life
          </p>
        </div>

        <div className="services__grid">
          {services.map((service) => (
            <div
              className={`service-card ${
                activeService === service.id ? "active" : ""
              }`}
              key={service.id}
              onClick={() => toggleService(service.id)}
            >
              <div className="service-card__header">
                <div className="service-card__icon">
                  <i className={service.icon}></i>
                </div>
                <h3 className="service-card__title">{service.title}</h3>
              </div>

              <p className="service-card__description">{service.description}</p>

              <ul className="service-card__benefits">
                {service.benefits.map((benefit, index) => (
                  <li key={index}>
                    <i className="fas fa-check-circle"></i>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="services__cta">
          <div className="services__cta-content">
            <h3>Ready to discuss your project?</h3>
            <p>
              Let me help you bring your ideas to life with the right solution
              for your business needs.
            </p>
          </div>
          <a href="#contact" className="btn btn-primary">
            Get in Touch
          </a>
        </div>
      </div>

      <div className="services__background">
        <div className="services__shape services__shape--1"></div>
        <div className="services__shape services__shape--2"></div>
      </div>
    </section>
  );
};

export default Services;
