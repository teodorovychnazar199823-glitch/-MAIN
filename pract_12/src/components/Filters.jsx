import "./Filters.css";

const currentYear = new Date().getFullYear();
const years = [];
for (let year = currentYear; year >= 1950; year--) {
  years.push(year);
}

function Filters({ filters, genres, onChange, onReset }) {
  function handleSearch(event) {
    event.preventDefault();
    const data = new FormData(event.target);
    onChange("query", data.get("query").trim());
  }

  return (
    <div className="filters">
      <form className="filters__field filters__field--search" onSubmit={handleSearch}>
        <label htmlFor="query">Keyword</label>
        <div className="filters__search">
          <input
            key={filters.query}
            id="query"
            name="query"
            type="search"
            placeholder="Search title..."
            defaultValue={filters.query}
          />
          <button className="button" type="submit">Search</button>
        </div>
      </form>

      <label className="filters__field">
        Genre
        <select value={filters.genre} onChange={(event) => onChange("genre", event.target.value)}>
          <option value="">All Genres</option>
          {genres.map((genre) => (
            <option key={genre.id} value={genre.id}>{genre.name}</option>
          ))}
        </select>
      </label>

      <label className="filters__field">
        Release year
        <select value={filters.year} onChange={(event) => onChange("year", event.target.value)}>
          <option value="">Any Year</option>
          {years.map((year) => (
            <option key={year} value={year}>{year}</option>
          ))}
        </select>
      </label>

      <label className="filters__field">
        Rating
        <select value={filters.rating} onChange={(event) => onChange("rating", event.target.value)}>
          <option value="">All Ratings</option>
          <option value="6">6.0+ Good</option>
          <option value="7">7.0+ Great</option>
          <option value="7.5">7.5+ Acclaimed</option>
          <option value="8">8.0+ Masterpiece</option>
        </select>
      </label>

      <label className="filters__field">
        Sort by
        <select value={filters.sort} onChange={(event) => onChange("sort", event.target.value)}>
          <option value="popularity.desc">Most Popular</option>
          <option value="vote_average.desc">Highest Rated</option>
          <option value="primary_release_date.desc">Newest Releases</option>
        </select>
      </label>

      <button className="button button--light" type="button" onClick={onReset}>Reset</button>
    </div>
  );
}

export default Filters;
