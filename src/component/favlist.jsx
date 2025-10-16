import React, { useEffect, useState } from 'react';
import Favourites from '../pages/Favourites';

export default function FavList() {
  const [favMovies, setFavMovies] = useState([]);

  useEffect(() => {
    const storedFavs = JSON.parse(localStorage.getItem('favmovies')) || [];
    setFavMovies(storedFavs);
  }, []);

  if (favMovies.length === 0) {
    return <p>No favorite movies added yet.</p>;
  }

  return (
    <div>
      <h2>My Favorite Movies</h2>
      <ul>
        {favMovies.map((movieId) => (
          <li key={movieId} style={{ marginBottom: '10px' }}>
            Movie ID: {movieId}
            <Favourites itemId={movieId} />
          </li>
        ))}
      </ul>
    </div>
  );
}
