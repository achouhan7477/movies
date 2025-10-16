import React, { useState, useEffect, useMemo } from 'react';
import useMovies from '../hooks/useGetMovies';
import SearchBar from '../component/SearchBar';
import { MovieCard } from '../component/MovieCard';
import "../styles/Home.css";

export default function Homes() {
  const [queryy, setQueryy] = useState("");
  const [page, setPage] = useState(1);
  const [filterYear, setFilterYear] = useState("");

  const { movie, totalPages, loading, error, setQuery, searchInputRef } = useMovies();

  useEffect(() => {
    setQuery(queryy);
  }, [queryy, setQuery]);
  
  useEffect(() => {
    console.log("Search input", searchInputRef.current);
  }, [searchInputRef]);


const filteredMovies = useMemo(() => {
   if (!filterYear) {
    return movie;
  }
  else {
  return movie.filter(m => m.release_date?.slice(0, 4) === filterYear);}
  
}, [movie, filterYear]);

useEffect(() => {
  console.log("Filtered", filteredMovies);
}, [filteredMovies]);

  return (
    <div className="home-container">
      <SearchBar ref={searchInputRef} query={queryy} setQuery={setQueryy} />

      <div className="filter-container mt-4 mb-4">
        <input
          type="text"
          placeholder="Filter by year"
          value={filterYear}
          onChange={(e) => setFilterYear(e.target.value)}
          className="px-3 py-2 border rounded"
        />
      </div>

      {loading ? (
        <div className="spinner-container">
          <div className="spinner"></div>
        </div>
      ) : error ? (
        <p className="text-center text-red-500 mt-4">{error}</p>
      ) : filteredMovies.length === 0 ? (
        <p className="text-center mt-4">No movies found</p>
      ) : (
        <>
          <div className="movie-grid">
            {filteredMovies.map((m) => (
              <MovieCard key={m.id} movie={m} />
            ))}
          </div>

          <div className="pagination mt-6 flex justify-center gap-4">
            <button
              onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
              disabled={page === 1}
              className="px-4 py-2 bg-gray-700 text-white rounded disabled:opacity-50"
            >
              Previous
            </button>
            <span className="text-lg font-medium">
              Page {page} of {totalPages}
            </span>
            <button
              onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={page === totalPages}
              className="px-4 py-2 bg-gray-700 text-white rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}
