import logo from "../images/logo.png";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <img className="header__img" src={logo} alt="Book Store" />
      <nav className="header__nav">
        <a className="header__link" href="#">
          HOME
        </a>
        <a className="header__link" href="#">
          ABOUT
        </a>
        <a className="header__link" href="#">
          CONTACT
        </a>
        <a className="header__link" href="#">
          PAGE 1
        </a>
        <a className="header__link" href="#">
          PAGE 2
        </a>
        <a className="header__link" href="#">
          STORE
        </a>
      </nav>
      <button className="header__cart" type="button" aria-label="Cart">
        <svg
          width="28"
          height="30"
          viewBox="0 0 28 30"
          fill="none"
          stroke="white"
          strokeWidth="2"
        >
          <path d="M0 1h5l5.5 15h14L28 5H6.5M10.5 16L7 21.5h19" />
          <circle cx="8.5" cy="27" r="2.8" fill="white" stroke="none" />
          <circle cx="23.5" cy="27" r="2.8" fill="white" stroke="none" />
        </svg>
        <span className="header__count">0</span>
      </button>
    </header>
  );
}

export default Header;
