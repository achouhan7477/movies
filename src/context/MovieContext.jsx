// import { createContext, useReducer, useEffect } from "react";

// const initialState = {
//   favourites: JSON.parse(localStorage.getItem("favourites")) || [],
//   theme: localStorage.getItem("theme") || "light",
// };


// function reducer(state, action) {
//   switch (action.type) {
//     case "TOGGLE_FAVOURITE":
//       const isFav = state.favourites.some(
//         (movie) => movie.id === action.payload.id
//       );
//       const updatedFavourites = isFav
//         ? state.favourites.filter((movie) => movie.id !== action.payload.id)
//         : [...state.favourites, action.payload];

//       localStorage.setItem("favourites", JSON.stringify(updatedFavourites));
//       return { ...state, favourites: updatedFavourites };

//     case "TOGGLE_THEME":
//       const newTheme = state.theme === "light" ? "dark" : "light";
//       localStorage.setItem("theme", newTheme);
//       return { ...state, theme: newTheme };

//     default:
//       return state;
//   }
// }

// export const MovieContext = createContext();

// // ------------- Context Provider -------------
// export function MovieProvider({ children }) {
//   const [state, dispatch] = useReducer(reducer, initialState);

//   return (
//     <MovieContext.Provider value={{ state, dispatch }}>
//       {children}
//     </MovieContext.Provider>
//   );
// }
