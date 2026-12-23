import book1 from "../images/book-1.png";
import book2 from "../images/book-2.png";
import book3 from "../images/book-3.png";
import book4 from "../images/book-4.png";
import book5 from "../images/book-5.png";
import book6 from "../images/book-6.png";
import BookCard from "./BookCard";
import "./Books.css";

const books = [
  { image: book1, title: "Quiet Bloom", oldPrice: "$50.00", newPrice: "$24.00" },
  { image: book2, title: "Sea of Light", oldPrice: "$20.00", newPrice: "$17.00" },
  { image: book3, title: "Golden Silence", oldPrice: "$23.00", newPrice: "$12.00" },
  { image: book4, title: "House of Ferns", oldPrice: "$25.00", newPrice: "$19.00" },
  { image: book5, title: "Soft Horizon", oldPrice: "$25.00", newPrice: "$20.00" },
  { image: book6, title: "Morning Glass", oldPrice: "$10.00", newPrice: "$7.00" },
];

function Books() {
  return (
    <section className="books">
      <p className="books__subtitle">Book Collection</p>
      <h2 className="books__title">My Books</h2>
      <div className="books__list">
        {books.map((book) => (
          <BookCard
            key={book.title}
            image={book.image}
            title={book.title}
            oldPrice={book.oldPrice}
            newPrice={book.newPrice}
          />
        ))}
      </div>
    </section>
  );
}

export default Books;
