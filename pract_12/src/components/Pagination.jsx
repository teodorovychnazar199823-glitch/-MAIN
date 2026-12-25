import "./Pagination.css";

function Pagination({ page, totalPages, onChange }) {
  return (
    <div className="pagination">
      <button
        className="button button--light"
        type="button"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
      >
        Previous
      </button>
      <span>Page {page} of {totalPages}</span>
      <button
        className="button button--light"
        type="button"
        disabled={page >= totalPages}
        onClick={() => onChange(page + 1)}
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;
