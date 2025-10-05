import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section id="home" className="home gsap-section">
      <div className="home__inner">
        <h1 className="home__name gsap-parallax-title">Đặng Nguyễn Thảo Nhi</h1>
        <p className="home__role gsap-fade-up">Web Developer — Java & React</p>
        <p className="home__desc gsap-fade-up">
          I build clean, responsive, and efficient web applications using modern
          technologies like Java, JavaScript, and React. I enjoy transforming
          ideas into functional and visually appealing digital experiences.
        </p>
      </div>
    </section>
  );
}

export default Hero;


