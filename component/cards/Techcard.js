import React from "react";

const Techcard = ({ title, shortDesc, icon }) => {
  return (
    <div className="glass-card">
      {icon && <div className="skill-icon">{icon}</div>}
      <h3>{title}</h3>
      <p>{shortDesc}</p>
    </div>
  );
};

export default Techcard;
