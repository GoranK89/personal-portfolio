import { LuMonitorCog, LuAppWindow, LuServerCog } from "react-icons/lu";

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about__content">
          {/* Left side */}
          <div className="about__services">
            <div className="service-item">
              <div className="service-icon">
                <LuMonitorCog />
              </div>
              <div className="service-info">
                <h3>Website Development</h3>
                <p>
                  Creating responsive, modern websites with clean code and
                  optimal performance.
                </p>
              </div>
            </div>

            <div className="service-item">
              <div className="service-icon">
                <LuAppWindow />
              </div>
              <div className="service-info">
                <h3>App Development</h3>
                <p>Building desktop applications using with Electron.</p>
              </div>
            </div>

            <div className="service-item">
              <div className="service-icon">
                <LuServerCog />
              </div>
              <div className="service-info">
                <h3>Website Hosting</h3>
                <p>Reliable hosting solutions, and maintenance.</p>
              </div>
            </div>
          </div>

          {/* Right side - Bio and stats */}
          <div className="about__bio">
            <h3>About Me</h3>
            <p>
              I'm a passionate web developer with a keen eye for design and a
              strong technical background. With over 3 years of experience, I
              specialize in creating seamless digital experiences that help
              businesses grow their online presence and achieve their goals.
            </p>

            <div className="about__stats">
              <div className="stat-item">
                <h4>3+</h4>
                <p>Years Experience</p>
              </div>
              <div className="stat-item">
                <h4>30+</h4>
                <p>Projects Completed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
