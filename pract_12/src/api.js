const API_URL = "https://api.themoviedb.org/3";
export const IMAGE_URL = "https://image.tmdb.org/t/p";

async function request(path, params = {}, token = localStorage.getItem("token")) {
  const query = new URLSearchParams(params);
  const response = await fetch(`${API_URL}${path}?${query}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!response.ok) {
    const error = new Error(`Request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }

  return response.json();
}

export function checkToken(token) {
  return request("/authentication", {}, token);
}

export async function getGenres() {
  const data = await request("/genre/movie/list");
  return data.genres;
}

export function getMovie(id) {
  return request(`/movie/${id}`, { append_to_response: "videos,credits" });
}

export function getMovies(filters) {
  if (filters.query) {
    return searchMovies(filters);
  }
  return discoverMovies(filters);
}

function discoverMovies({ genre, year, rating, sort, page }) {
  const params = { sort_by: sort, page };

  if (genre) params.with_genres = genre;
  if (year) params.primary_release_year = year;
  if (rating) params["vote_average.gte"] = rating;
  if (sort === "vote_average.desc") params["vote_count.gte"] = 200;
  if (sort === "primary_release_date.desc") {
    params["primary_release_date.lte"] = new Date().toISOString().slice(0, 10);
  }

  return request("/discover/movie", params);
}

async function searchMovies({ query, genre, year, rating, sort, page }) {
  const params = { query, page };
  if (year) params.primary_release_year = year;

  const data = await request("/search/movie", params);

  const results = data.results.filter((movie) => {
    const genreOk = !genre || movie.genre_ids.includes(Number(genre));
    const ratingOk = !rating || movie.vote_average >= Number(rating);
    return genreOk && ratingOk;
  });

  results.sort((a, b) => {
    if (sort === "vote_average.desc") return b.vote_average - a.vote_average;
    if (sort === "primary_release_date.desc") {
      return (b.release_date || "").localeCompare(a.release_date || "");
    }
    return b.popularity - a.popularity;
  });

  return { ...data, results };
}
