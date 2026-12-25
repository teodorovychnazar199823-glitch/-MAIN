import { Link, Navigate, Outlet, useNavigate } from "react-router-dom";
import "./Layout.css";

function Layout() {
  const navigate = useNavigate();

  if (!localStorage.getItem("token")) {
    return <Navigate to="/login" replace />;
  }

  function logout() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  return (
    <>
      <header className="header">
        <Link className="header__logo" to="/dashboard">TMDB Overview</Link>
        <button className="button button--light" type="button" onClick={logout}>Logout</button>
      </header>
      <main className="main">
        <Outlet />
      </main>
      <footer className="footer">
        This product uses the TMDB API but is not endorsed or certified by TMDB.
      </footer>
    </>
  );
}

export default Layout;
