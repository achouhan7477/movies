// import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./component/Navbar";
import Home from "./pages/Home";
import Favourites from "./pages/Favourites";
import MovieDetails from "./pages/details";
import { ThemeProvider } from "./context/ThemeContext";
import FavList from "./component/favlist";
import Tailwind from "./component/tailwind";
import './index.css'

export default function App() {
 
  return (
    <ThemeProvider>
      <Navbar />
      {/* <Tailwind/> */}
      <Routes>
        <Route
          path="/"
          element={<Home  />}
        />
        <Route
          path="/favourites"
          element={<FavList />} />
          </Routes>
    </ThemeProvider>
  );
}
