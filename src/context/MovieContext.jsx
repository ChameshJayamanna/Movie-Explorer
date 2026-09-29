import { createContext, useContext, useEffect, useState } from "react";
import tmdbApi, { searchMovies } from "../services/tmdbApi";

const MovieContext = createContext();

export const MovieProvider = ({ children }) => {
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [searchQuery, setSearchQuery] = useState(
  () => localStorage.getItem("lastSearch") || ""
);

  const [searchPage, setSearchPage] = useState(1);
  const [totalSearchPages, setTotalSearchPages] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);

  const [loading, setLoading] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);

  const [error, setError] = useState("");
  const [searchError, setSearchError] = useState("");

  const fetchTrendingMovies = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await tmdbApi.get("/trending/movie/day");

      setTrendingMovies(response.data.results);
    } catch (error) {
      setError("Failed to load trending movies.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

 const handleSearch = async (query) => {
  if (!query.trim()) {
    setSearchResults([]);
    setSearchQuery("");
    localStorage.removeItem("lastSearch");
    setSearchPage(1);
    setTotalSearchPages(1);
    return;
  }

  try {
    setSearchLoading(true);
    setSearchError("");

    setSearchQuery(query);
    localStorage.setItem("lastSearch", query);
    setSearchPage(1);

    const data = await searchMovies(query, 1);

    setSearchResults(data.results);
    setTotalSearchPages(data.total_pages);
  } catch (error) {
    setSearchError("Failed to search movies.");
    console.error(error);
  } finally {
    setSearchLoading(false);
  }
};

  const loadMoreSearchResults = async () => {
    if (
      loadingMore ||
      !searchQuery ||
      searchPage >= totalSearchPages
    ) {
      return;
    }

    try {
      setLoadingMore(true);

      const nextPage = searchPage + 1;

      const data = await searchMovies(searchQuery, nextPage);

      setSearchResults((previousResults) => [
        ...previousResults,
        ...data.results,
      ]);

      setSearchPage(nextPage);
    } catch (error) {
      setSearchError("Failed to load more movies.");
      console.error(error);
    } finally {
      setLoadingMore(false);
    }
  };

  useEffect(() => {
  fetchTrendingMovies();

  const lastSearch = localStorage.getItem("lastSearch");

  if (lastSearch) {
    handleSearch(lastSearch);
  }
}, []);

  return (
    <MovieContext.Provider
      value={{
        trendingMovies,
        searchResults,
        searchQuery,
        loading,
        searchLoading,
        error,
        searchError,
        handleSearch,
        loadMoreSearchResults,
        loadingMore,
      }}
    >
      {children}
    </MovieContext.Provider>
  );
};

export const useMovies = () => useContext(MovieContext);