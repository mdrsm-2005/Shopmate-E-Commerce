import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Pagination = ({ page, pages, onPageChange }) => {
  if (pages <= 1) return null;

  return (
    <div className="pagination-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', marginTop: '2rem' }}>
      <button
        className="btn btn-secondary"
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        style={{ padding: '0.5rem' }}
      >
        <ChevronLeft size={20} />
      </button>

      <div style={{ display: 'flex', gap: '0.5rem' }}>
        {[...Array(pages).keys()].map((p) => (
          <button
            key={p + 1}
            className={`btn ${p + 1 === page ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => onPageChange(p + 1)}
            style={{ width: '40px', height: '40px', padding: 0 }}
          >
            {p + 1}
          </button>
        ))}
      </div>

      <button
        className="btn btn-secondary"
        onClick={() => onPageChange(page + 1)}
        disabled={page === pages}
        style={{ padding: '0.5rem' }}
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
};

export default Pagination;
