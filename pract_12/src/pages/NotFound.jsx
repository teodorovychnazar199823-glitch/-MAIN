import { Link } from "react-router-dom";
import "./NotFound.css";

function NotFound() {
  return (
    <section className="not-found">
      <h1 className="not-found__title">404</h1>
      <p>This page doesn't exist</p>
      <Link className="button" to="/dashboard">Back to Dashboard</Link>
    </section>
  );
}

export default NotFound;
