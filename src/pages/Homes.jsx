












// import { useEffect, useState } from "react";
// import {MovieCard} from "../component/MovieCard";
// import SearchBar from "../component/SearchBar";
// import axios from "axios";
// import "../styles/Home.css";

// const BASE_URL = "https://api.themoviedb.org/3";
// const API_KEY = "6c24036a3039c96a62d077159677d9ba";

// export default function Home() {
//   const [movies, setMovies] = useState([]);
//   const [query, setQuery] = useState("");
//   const [page, setPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const [loading, setLoading] = useState(false)

//   useEffect(() => {
//     async function fetchMovieList(pageNumber = 1) {
//       try {
//         const res = await axios.get(
//           `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=${pageNumber}`
//         );
//         setMovies(res.data.results);
//         setTotalPages(res.data.total_pages);
//         setLoading(true)
//         console.log("res", res.data.results);
//       } catch (err) {
//         console.error(err);
//       }
//     }
//     fetchMovieList();
//   }, []);

//   useEffect(() => {
//     if (!query) return;

//     const timer = setTimeout(() => {
//       async function fetchSearch(pageNumber = 1) {
//         try {
//           const res = await axios.get(
//             `${BASE_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=${query}&page=${pageNumber}&include_adult=false`
//           );
//           setMovies(res.data.results);
//         setLoading(true)
//         setLoading(true)

//           setTotalPages(res.data.total_pages);
//           console.log("total", res.data)
//         } catch (err) {
//           console.error(err);
//         }
//       }
//       fetchSearch();
//     }, 500);

//     return () => clearTimeout(timer);
//   }, [query, page]);

//   return (
//     <div>
//       <SearchBar query={query} setQuery={setQuery} />
//       <div className="home-container">
//         {movies.length > 0 ? (
//           movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)
//         ) : (
//           <p className="no-results">No movies found</p>
//         )}
//       </div>
//       {/* {loading ? (<div className="spinner-container">
//         <div className="spinner"></div>
//       </div>) : ( */}
//       {movies.length > 0 && (
//         <div className="pagination">
//           <button
//             onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
//             disabled={page === 1}
//           >
//             Previous
//           </button>
//           <span>
//             Page {page} of {totalPages}
//           </span>
//           <button
//             onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
//             disabled={page === totalPages}
//           >
//             Next
//           </button>
//         </div>
//       )}
//     </div>)


// }

