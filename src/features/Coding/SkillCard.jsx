import React from 'react';

const SkillCard = ({ index, title, items }) => {
  return (
    <div className="skill-card">
      <span className="skill-index">{index}</span>
      <h3 className="skill-title" dangerouslySetInnerHTML={{ __html: title }} />
      <p className="skill-items">{items.join(' · ')}</p>
    </div>
  );
};

export default SkillCard;


