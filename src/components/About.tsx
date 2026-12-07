import "./styles/About.css";
import { config } from "../config";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <div className="about-header">
          <div className="about-avatar">
            <img src="/images/profile.jpg" alt={config.developer.fullName} />
          </div>
          <h3 className="title">{config.about.title}</h3>
        </div>
        <p className="para">{config.about.description}</p>
      </div>
    </div>
  );
};

export default About;
