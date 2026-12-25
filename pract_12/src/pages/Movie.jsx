import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { getMovie, IMAGE_URL } from "../api";
import NotFound from "./NotFound";
import "./Movie.css";

function Movie() {
  const { movieId } = useParams();
  const [movie, setMovie] = useState(null);
  const [errorStatus, setErrorStatus] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    let ignore = false;
    setMovie(null);
    setErrorStatus(null);

    getMovie(movieId)
      .then((result) => {
        if (!ignore) setMovie(result);
      })
      .catch((error) => {
        if (ignore) return;
        if (error.status === 401) {
          localStorage.removeItem("token");
          navigate("/login");
          return;
        }
        setErrorStatus(error.status || 500);
      });

    return () => {
      ignore = true;
    };
  }, [movieId, navigate]);

  if (errorStatus === 404) return <NotFound />;
  if (errorStatus) return <p className="error" role="alert">Could not load the movie. Try again later.</p>;
  if (!movie) return <div className="loader" aria-label="Loading"></div>;

  const videos = movie.videos.results.filter((video) => video.site === "YouTube");
  const trailer = videos.find((video) => video.type === "Trailer");
  const cast = movie.credits.cast.slice(0, 8);

  return (
    <>
      <Link className="button button--light" to={`/dashboard${location.state || ""}`}>
        ← Back to Dashboard
      </Link>

      <section className="movie">
        {movie.poster_path && (
          <img className="movie__img" src={`${IMAGE_URL}/w500${movie.poster_path}`} alt={movie.title} />
        )}
        <div className="movie__content">
          <h1>{movie.title}</h1>
          {movie.tagline && <p className="movie__tagline">{movie.tagline}</p>}
          <p>
            ★ {movie.vote_average.toFixed(1)} / 10 ({movie.vote_count} votes)
          </p>
          <div className="tags">
            {movie.genres.map((genre) => (
              <span className="tag" key={genre.id}>{genre.name}</span>
            ))}
          </div>
          <p><b>Release date:</b> {movie.release_date || "Unknown"}</p>
          <p><b>Runtime:</b> {movie.runtime ? `${movie.runtime} min` : "Unknown"}</p>
          <p><b>Budget:</b> {movie.budget ? `$${movie.budget.toLocaleString("en-US")}` : "Unknown"}</p>
          <h2>Overview</h2>
          <p className="movie__text">{movie.overview || "No description"}</p>
          {trailer ? (
            <a
              className="button"
              href={`https://www.youtube.com/watch?v=${trailer.key}`}
              target="_blank"
              rel="noreferrer"
            >
              Watch
            </a>
          ) : (
            <button className="button" type="button" disabled>No trailer</button>
          )}
        </div>
      </section>

      {cast.length > 0 && (
        <section>
          <h2>Cast</h2>
          <div className="cast">
            {cast.map((actor) => (
              <div className="cast__item" key={actor.credit_id}>
                <b>{actor.name}</b>
                <p>{actor.character}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}

export default Movie;
