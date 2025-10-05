import React from 'react';
import SkillCard from './SkillCard';
import { skillsData } from './skillsData';
import './Coding.css';

const Coding = () => {
  return (
    <section id="coding" className="skills-section gsap-section">
      <div className="skills-container">
        <h2 className="skills-main-title gsap-parallax-title">Core Skills</h2>
        <p className="skills-subtitle gsap-fade-up">Here’s a quick look at my technical toolkit 👇</p>
        <div className="skills-grid gsap-fade-up">
          {skillsData.map((skill) => (
            <SkillCard key={skill.index} index={skill.index} title={skill.title} items={skill.items} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Coding;
