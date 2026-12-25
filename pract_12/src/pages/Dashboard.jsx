import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { getGenres, getMovies } from "../api";
import Filters from "../components/Filters";
import MovieCard from "../components/MovieCard";
import Pagination from "../components/Pagination";
import "./Dashboard.css";

function Dashboard() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [genres, setGenres] = useState([]);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const query = searchParams.get("query") || "";
  const genre = searchParams.get("genre") || "";
  const year = searchParams.get("year") || "";
  const rating = searchParams.get("rating") || "";
  const sort = searchParams.get("sort") || "popularity.desc";
  const page = Number(searchParams.get("page")) || 1;

  useEffect(() => {
    getGenres()
      .then(setGenres)
      .catch(() => setGenres([]));
  }, []);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError("");

    getMovies({ query, genre, year, rating, sort, page })
      .then((result) => {
        if (ignore) return;
        setData(result);
        setLoading(false);
      })
      .catch((error) => {
        if (ignore) return;
        if (error.status === 401) {
          localStorage.removeItem("token");
          navigate("/login");
          return;
        }
        setError("Could not load movies. Try again later.");
        setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [query, genre, year, rating, sort, page, navigate]);

  function changeFilter(name, value) {
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set(name, value);
    } else {
      params.delete(name);
    }
    params.delete("page");
    setSearchParams(params);
  }

  function changePage(newPage) {
    const params = new URLSearchParams(searchParams);
    params.set("page", newPage);
    setSearchParams(params);
    window.scrollTo(0, 0);
  }

  const totalPages = data ? Math.min(data.total_pages, 500) : 1;

  return (
    <>
      <h1>Movie Dashboard</h1>
      <Filters
        filters={{ query, genre, year, rating, sort }}
        genres={genres}
        onChange={changeFilter}
        onReset={() => setSearchParams({})}
      />

      {error && <p className="error" role="alert">{error}</p>}

      {loading && (
        <div className="movies" aria-label="Loading">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
            <div className="card card--loading" key={item}></div>
          ))}
        </div>
      )}

      {!loading && !error && (
        <>
          {data.results.length === 0 ? (
            <p className="movies__empty">No matching movies found on this page</p>
          ) : (
            <div className="movies">
              {data.results.map((movie) => (
                <MovieCard key={movie.id} movie={movie} genres={genres} />
              ))}
            </div>
          )}
          {totalPages > 1 && (
            <Pagination page={page} totalPages={totalPages} onChange={changePage} />
          )}
        </>
      )}
    </>
  );
}

export default Dashboard;
