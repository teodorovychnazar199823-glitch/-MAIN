import hero from "../images/hero.jpg";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero__content">
        <p className="hero__subtitle">Over 4000 Amazon Reviews</p>
        <h1 className="hero__title">Best selling book</h1>
        <p className="hero__text">
          Our bookstore is a welcoming place for readers, writers, and curious minds.
        </p>
        <button className="hero__button" type="button">VIEW MORE</button>
      </div>
      <img className="hero__img" src={hero} alt="Everything Inside You by Virginia Burton" />
    </section>
  );
}

export default Hero;
