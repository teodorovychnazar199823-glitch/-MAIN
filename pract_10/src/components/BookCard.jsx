import "./BookCard.css";

function BookCard({ image, title, oldPrice, newPrice }) {
  return (
    <div className="card">
      <img className="card__img" src={image} alt={title} />
      <h3 className="card__title">{title}</h3>
      <p className="card__prices">
        <s className="card__old">{oldPrice}</s>
        <span className="card__new">{newPrice}</span>
      </p>
      <button className="card__button" type="button">ADD TO CART</button>
    </div>
  );
}

export default BookCard;
