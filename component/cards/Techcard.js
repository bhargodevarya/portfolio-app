const Techcard = ({ title, shortDesc, image }) => {
  return (
    <div className="skill-card">
      <img src={image} alt={title} className="skill-card-img" />
      <h3 className="skill-card-title">{title}</h3>
      <p className="skill-card-desc">{shortDesc}</p>
    </div>
  );
};

export default Techcard;
