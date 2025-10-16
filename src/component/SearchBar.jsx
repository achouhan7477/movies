import "../styles/SearchBar.css";

export default function SearchBar({ query, setQuery }) {


  const handleClear = () => {
    setQuery("")
  }

  return (
    <div className="searchbar-container">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for a movie..."
        className="search-input"
      />
      {query && (
        <span className="clear-icon" onClick={handleClear}>
          ✖
        </span>
      )}

 
    </div>
  );
}
