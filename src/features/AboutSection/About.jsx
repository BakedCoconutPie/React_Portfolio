import React from "react";
import "./About.css";

function AboutSection() {
  return (
    <section id="info" className="about gsap-section">
      <div className="about__inner">
        <h2 className="about__title gsap-parallax-title">About Me</h2>
        <p className="about__text gsap-fade-up">
          I’m a passionate developer who loves creating web applications that are both
          beautiful and efficient.
        </p>
        <p className="about__text gsap-fade-up">
          I have experience working with Java for backend logic and React for frontend
          development. My goal is to write clean, maintainable code and continuously
          learn new tools to improve my workflow.
        </p>

        {/* Core Skills moved to Coding section */}
      </div>
    </section>
  );
}

export default AboutSection;


