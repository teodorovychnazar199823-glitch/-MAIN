import book7 from "./images/book-7.png";
import book8 from "./images/book-8.png";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Books from "./components/Books";
import InfoBlock from "./components/InfoBlock";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <Hero />
      <Books />
      <InfoBlock image={book7} title="Featured Books for Thoughtful Living">
        <p className="info__text">
          Discover a carefully selected collection of inspiring books about
          personal growth, creativity, nature, and the quiet moments that shape
          everyday life. Each title combines thoughtful writing with elegant
          botanical design, making these books meaningful reads and beautiful
          additions to any home library.
        </p>
        <p className="info__book">The Quiet Season</p>
        <p className="info__author">By Maya Ellison</p>
      </InfoBlock>
      <InfoBlock image={book8} title="Hold Still" reversed>
        <p className="info__author">By Jonah Reeves</p>
        <p className="info__text">
          Through short essays and personal observations, Hold Still invites
          readers to pause, breathe, and become more present. This thoughtful
          collection is ideal for anyone looking for calm, clarity, and a more
          intentional approach to daily life.
        </p>
        <p className="info__book">
          <b>Genre:</b> Essays & Reflections
          <br />
          <b>Price:</b> $26.00
        </p>
      </InfoBlock>
      <Footer />
    </>
  );
}

export default App;
