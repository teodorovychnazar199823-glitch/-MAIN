import "./InfoBlock.css";

function InfoBlock({ image, title, reversed, children }) {
  return (
    <section className={reversed ? "info info--reversed" : "info"}>
      <div className="info__content">
        <h2 className="info__title">{title}</h2>
        {children}
      </div>
      <img className="info__img" src={image} alt={title} />
    </section>
  );
}

export default InfoBlock;
