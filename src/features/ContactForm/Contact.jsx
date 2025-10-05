import React from "react";
import "./Contact.css";

function ContactForm() {
  return (
    <section id="contact" className="contact gsap-section">
      <div className="contact__inner">
        <h2 className="contact__title gsap-parallax-title">Get in Touch</h2>
        <p className="contact__lead gsap-fade-up">Let’s connect!</p>
        <p className="contact__text gsap-fade-up">
          I’m open to collaboration, learning opportunities, and new projects. If you’d like
          to work together or just chat about code, feel free to reach out.
        </p>

        <ul className="contact__list gsap-fade-up">
          <li>
            <strong>Email:</strong> <a href="mailto:thaonhi.dn.dn123@gmail.com">thaonhi.dn.dn123@gmail.com</a>
          </li>
          <li>
            <strong>GitHub:</strong> <a href="https://github.com/BakedCoconutPie" target="_blank" rel="noreferrer">github.com/BakedCoconutPie</a>
          </li>
        </ul>
      </div>
    </section>
  );
}

export default ContactForm;


