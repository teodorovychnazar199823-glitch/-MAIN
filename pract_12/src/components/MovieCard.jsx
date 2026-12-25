import { Link, useLocation } from "react-router-dom";
import { IMAGE_URL } from "../api";
import "./MovieCard.css";

function MovieCard({ movie, genres }) {
  const location = useLocation();
  const movieGenres = genres.filter((genre) => movie.genre_ids.includes(genre.id));

  return (
    <Link className="card" to={`/movie/${movie.id}`} state={location.search}>
      {movie.poster_path ? (
        <img className="card__img" src={`${IMAGE_URL}/w342${movie.poster_path}`} alt={movie.title} />
      ) : (
        <div className="card__img card__img--empty">No poster</div>
      )}
      <span className="card__rating">
        ★ {movie.vote_count > 0 ? movie.vote_average.toFixed(1) : "NR"}
      </span>
      <div className="card__content">
        <h2 className="card__title">{movie.title}</h2>
        <p className="card__info">
          {movie.release_date ? movie.release_date.slice(0, 4) : "No date"} • {movie.vote_count} votes
        </p>
        <p className="card__text">{movie.overview}</p>
        <div className="tags">
          {movieGenres.map((genre) => (
            <span className="tag" key={genre.id}>{genre.name}</span>
          ))}
        </div>
      </div>
    </Link>
  );
}

export default MovieCard;
