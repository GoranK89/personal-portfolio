import profileImage from "../../assets/images/profile.png";
import { FaHtml5, FaCss3, FaJs, FaReact } from "react-icons/fa";
import { IoLogoElectron } from "react-icons/io5";

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container hero__container">
        <div className="hero__content">
          {/* left side content */}
          <h1 className="hero__title">
            <span className="hero__title-greeting">
              Hello
              <span className="hero__title-dot">.</span>
            </span>
            <span className="hero__title-name">I'm Goran</span>
          </h1>
          <h2 className="hero__subtitle">I Build Apps & Websites</h2>
          <p className="hero__description">Let’s bring your idea to life</p>

          <div className="hero__cta">
            <a href="#contact" className="btn btn-primary">
              Got a project?
            </a>
            <a href="#projects" className="btn btn-secondary">
              Check My Work
            </a>
          </div>
        </div>

        {/* right side content */}
        <div className="hero__image">
          <img src={profileImage} alt="Goran Kolar - Web Developer" />
        </div>

        <div className="hero__tech">
          <div className="hero__tech-icons">
            <FaHtml5 />
            <FaCss3 />
            <FaReact />
            <FaJs />
            <IoLogoElectron />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
