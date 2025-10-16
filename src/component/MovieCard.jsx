import { Link } from "react-router-dom";
import "../styles/MovieCard.css";
import Favourites from "../pages/Favourites";

export function MovieCard({ movie }) {
  return (
    <div className="movie-card-wrapper">
      <div className="poster-wrapper">
        <Link to={`/movie/${movie.id}`} className="movie-card">
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
          />
        </Link>
      </div>
      <div className="movie-info" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <h3>{movie.title}</h3>
          <p>⭐ {movie.vote_average}</p>
        </div>
        <Favourites itemId={movie.id} />
      </div>
    </div>
  );
}
