import {
    Typography,
    Container,
    CircularProgress,
    Box,
    Paper,
} from "@mui/material";
import { useEffect, useRef } from "react";
import { useMovies } from "../context/MovieContext";
import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";

const Home = () => {
    const {
        trendingMovies,
        searchResults,
        searchQuery,
        loading,
        searchLoading,
        error,
        searchError,
        loadMoreSearchResults,
        loadingMore,
    } = useMovies();

    const loadMoreRef = useRef(null);

    useEffect(() => {
        if (!searchQuery) {
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    loadMoreSearchResults();
                }
            },
            {
                threshold: 1.0,
            }
        );

        if (loadMoreRef.current) {
            observer.observe(loadMoreRef.current);
        }

        return () => {
            observer.disconnect();
        };
    }, [searchQuery, loadMoreSearchResults]);

    if (loading) {
        return (
            <Box
                sx={{
                    minHeight: "80vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <CircularProgress />
            </Box>
        );
    }

    if (error) {
        return (
            <Container sx={{ py: 6 }}>
                <Typography color="error">{error}</Typography>
            </Container>
        );
    }

    const moviesToDisplay = searchQuery
        ? searchResults
        : trendingMovies;

    return (
        <Box
            sx={{
                minHeight: "calc(100vh - 64px)",
                backgroundColor: "background.default",
                py: { xs: 4, md: 6 },
            }}
        >
            <Container maxWidth="xl">

                {/* Hero / Search Section */}
                <Paper
                    elevation={0}
                    sx={{
                        p: { xs: 3, md: 5 },
                        mb: 6,
                        textAlign: "center",
                        borderRadius: 4,
                        backgroundColor: "background.paper",
                        border: 1,
                        borderColor: "divider",
                    }}
                >
                    <Typography
                        variant="h3"
                        sx={{
                            fontWeight: 800,
                            mb: 1,
                            fontSize: { xs: "2rem", md: "3rem" },
                        }}
                    >
                        Find Your Next Favorite Movie
                    </Typography>

                    <Typography
                        variant="body1"
                        color="text.secondary"
                        sx={{
                            mb: 4,
                            maxWidth: "600px",
                            mx: "auto",
                        }}
                    >
                        Search thousands of movies, explore details, and discover
                        something worth watching.
                    </Typography>

                    <SearchBar />
                </Paper>

                {/* Section Heading */}
                <Box sx={{ mb: 3 }}>
                    <Typography
                        variant="h4"
                        sx={{
                            fontWeight: 700,
                            fontSize: { xs: "1.6rem", md: "2rem" },
                        }}
                    >
                        {searchQuery ? "Search Results" : "Trending Movies"}
                    </Typography>

                    {searchQuery && (
                        <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                            Results for "{searchQuery}"
                        </Typography>
                    )}
                </Box>

                {searchLoading && (
                    <Box sx={{ display: "flex", justifyContent: "center", mb: 3 }}>
                        <CircularProgress size={28} />
                    </Box>
                )}

                {searchError && (
                    <Typography color="error" sx={{ mb: 3 }}>
                        {searchError}
                    </Typography>
                )}

                {searchQuery &&
                    !searchLoading &&
                    searchResults.length === 0 && (
                        <Typography color="text.secondary">
                            No movies found.
                        </Typography>
                    )}


                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "repeat(2, 1fr)",
                            sm: "repeat(3, 1fr)",
                            lg: "repeat(4, 1fr)",
                        },
                        gap: { xs: 2, sm: 3 },
                    }}
                >
                    {moviesToDisplay.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </Box>

                {/* Infinite Scroll Loader */}
                {searchQuery && (
                    <Box
                        ref={loadMoreRef}
                        sx={{
                            display: "flex",
                            justifyContent: "center",
                            py: 5,
                        }}
                    >
                        {loadingMore && <CircularProgress />}
                    </Box>
                )}
            </Container>
        </Box>
    );
};

export default Home;