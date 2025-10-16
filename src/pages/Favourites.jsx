import React, { useState, useEffect } from 'react';
import { FaHeart, FaRegHeart } from 'react-icons/fa';

export default function Favourites({ itemId }) {
  const [fav, setFav] = useState(false);

  useEffect(() => {
    const storedFavs = JSON.parse(localStorage.getItem('favmovies')) || [];
    setFav(storedFavs.includes(itemId));
  }, [itemId]);

  const favToggler = () => {
    const storedFavs = JSON.parse(localStorage.getItem('favmovies')) || [];
    let updatedFavs = [];

    if (!fav) {
      updatedFavs = [...storedFavs, itemId];
      console.log("added to fav");
    } else {
      updatedFavs = storedFavs.filter(id => id !== itemId);
      console.log("un fav");
    }

    localStorage.setItem('favmovies', JSON.stringify(updatedFavs));
    setFav(!fav);
  }

  return (
    <div>
      <button onClick={favToggler} className='fav'>
        {fav ? (
          <FaHeart style={{ color: 'red' }} />
        ) : (
          <FaRegHeart />
        )}
      </button>
    </div>
  )
}
