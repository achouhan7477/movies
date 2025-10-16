import axios from "axios";
import { useEffect, useRef, useState } from "react";

const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = "6c24036a3039c96a62d077159677d9ba";

export default function useFetchMovies() {
  const [movie, setMovie] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");

  const searchInputRef = useRef();

  useEffect(() => {
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, []);

  useEffect(() => {
    const source = axios.CancelToken.source();
    console.log("API CALL FOR GET DATA");
    async function getMovieList() {
      setLoading(true);
      setError(null);
      try {
        const res = await axios.get(
          `${BASE_URL}/movie/popular?api_key=${API_KEY}`
        );
        setMovie(res?.data?.results);
        setTotalPages(res?.data?.total_pages);
        // console.log(setMovie);
        // console.log(setTotalPages);
        // console.log(res?.data);
        // console.log(res);
      } catch (err) {
        console.log(err);
        setError("Error in getting movies");
      } finally {
        setLoading(false);
      }
    }
    getMovieList();
    return () => {
      source.cancel("Component unmounted, search request canceled");
    };
  }, []);

  useEffect(() => {
    const source = axios.CancelToken.source();

    const debouncing = setTimeout(() => {
      if (!query) return;

      // console.log("Search APP CALL");

      async function getSearch(pageNumber = 1) {
        setLoading(true);
        setError(null);
        try {
          const res = await axios.get(
            `${BASE_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=${query}&page=${pageNumber}&include_adult=false`,
            { cancelToken: source.token }
          );
          setMovie(res?.data?.results);
          setTotalPages(res?.data?.total_pages);
        } catch (err) {
          if (axios.isCancel(err)) {
            // console.log("Request canceled", err.message);
          } else {
            // console.log(err);
            setError("Issue in searching");
          }
        } finally {
          setLoading(false);
        }
      }

      getSearch();
    }, 500);

    return () => {
      // console.log("debouncing", debouncing);
      clearTimeout(debouncing);
      source.cancel("Component unmounted, search request canceled");
    };
  }, [query]);

  return { movie, totalPages, loading, error, query, setQuery, searchInputRef };
}
