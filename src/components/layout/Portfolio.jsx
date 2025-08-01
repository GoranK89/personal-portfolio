import { useState } from "react";

const projects = [
  {
    id: 1,
    title: "E-Commerce Website",
    category: "Web Development",
    image: "/assets/projects/ecommerce.jpg",
    description:
      "A fully responsive e-commerce platform built with React and Node.js.",
    tags: ["React", "Node.js", "MongoDB", "Express"],
    liveLink: "https://example.com/ecommerce",
    codeLink: "https://github.com/yourusername/ecommerce",
  },
  {
    id: 2,
    title: "Fitness Tracker App",
    category: "App Development",
    image: "/assets/projects/fitness-app.jpg",
    description:
      "A cross-platform mobile app for tracking workouts and nutrition.",
    tags: ["React Native", "Firebase", "Redux"],
    liveLink: "https://example.com/fitness-app",
    codeLink: "https://github.com/yourusername/fitness-app",
  },
  {
    id: 3,
    title: "Banking Dashboard UI",
    category: "UI/UX Design",
    image: "/assets/projects/banking-ui.jpg",
    description: "A modern dashboard interface for online banking services.",
    tags: ["Figma", "Adobe XD", "UI Design"],
    liveLink: "https://example.com/banking-ui",
    codeLink: "https://github.com/yourusername/banking-ui",
  },
  {
    id: 4,
    title: "Weather Forecast App",
    category: "Web Development",
    image: "/assets/projects/weather-app.jpg",
    description: "Real-time weather application with geolocation features.",
    tags: ["JavaScript", "Weather API", "CSS3"],
    liveLink: "https://example.com/weather-app",
    codeLink: "https://github.com/yourusername/weather-app",
  },
  {
    id: 5,
    title: "Task Management System",
    category: "Web Development",
    image: "/assets/projects/task-manager.jpg",
    description: "A collaborative task management system for teams.",
    tags: ["React", "Firebase", "Material UI"],
    liveLink: "https://example.com/task-manager",
    codeLink: "https://github.com/yourusername/task-manager",
  },
  {
    id: 6,
    title: "Travel Companion App",
    category: "App Development",
    image: "/assets/projects/travel-app.jpg",
    description: "A travel planning and itinerary management application.",
    tags: ["React Native", "Maps API", "Node.js"],
    liveLink: "https://example.com/travel-app",
    codeLink: "https://github.com/yourusername/travel-app",
  },
];

const Portfolio = () => {
  // Categories for filtering projects
  const categories = [
    "All",
    "Web Development",
    "App Development",
    "UI/UX Design",
  ];

  // State for active category filter
  const [activeCategory, setActiveCategory] = useState("All");

  // Filter projects based on active category
  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="portfolio">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        <p className="section-subtitle">Check out some of my recent work</p>

        {/* Filter buttons */}
        <div className="portfolio__filters">
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-btn ${
                activeCategory === category ? "active" : ""
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <div className="portfolio__grid">
          {filteredProjects.map((project) => (
            <div className="portfolio__item" key={project.id}>
              <div className="portfolio__item-img">
                <img src={project.image} alt={project.title} />
                <div className="portfolio__item-overlay">
                  <div className="portfolio__item-links">
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm"
                    >
                      Live Demo
                    </a>
                    <a
                      href={project.codeLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-outline"
                    >
                      View Code
                    </a>
                  </div>
                </div>
              </div>
              <div className="portfolio__item-content">
                <h3 className="portfolio__item-title">{project.title}</h3>
                <p className="portfolio__item-description">
                  {project.description}
                </p>
                <div className="portfolio__item-tags">
                  {project.tags.map((tag, index) => (
                    <span key={index} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Show more button (optional) */}
        <div className="portfolio__more">
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            See More Projects
          </a>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
