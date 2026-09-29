import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Container,
  Typography,
  Box,
  CircularProgress,
  Button,
  Chip,
  Paper,
} from "@mui/material";
import { getMovieDetails } from "../services/tmdbApi";
import { useFavorites } from "../context/FavoritesContext";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";
const BACKDROP_BASE_URL = "https://image.tmdb.org/t/p/original";

const MovieDetails = () => {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getMovieDetails(id);
        setMovie(data);
      } catch (error) {
        console.error(error);
        setError("Failed to load movie details.");
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: "80vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "background.default",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box
        sx={{
          minHeight: "80vh",
          backgroundColor: "background.default",
          py: 6,
        }}
      >
        <Container>
          <Typography color="error">{error}</Typography>
        </Container>
      </Box>
    );
  }

  const releaseYear = movie.release_date
    ? movie.release_date.substring(0, 4)
    : "N/A";

  const trailer = movie.videos?.results?.find(
    (video) =>
      video.site === "YouTube" &&
      video.type === "Trailer"
  );

  return (
    <Box
      sx={{
        minHeight: "calc(100vh - 64px)",
        backgroundColor: "background.default",
        pb: 6,
      }}
    >
      {/* Backdrop */}
      {movie.backdrop_path && (
        <Box
          sx={{
            height: { xs: 220, md: 400 },
            backgroundImage: `linear-gradient(
              to bottom,
              rgba(0,0,0,0.15),
              background.default
            ), url(${BACKDROP_BASE_URL}${movie.backdrop_path})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      )}

      {/* Main Content */}
      <Container
        maxWidth="md"
        sx={{
          mt: movie.backdrop_path ? -12 : 5,
        }}
      >
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 5 },
            borderRadius: 4,
            backgroundColor: "background.paper",
            border: 1,
            borderColor: "divider",
          }}
        >
          {/* Centered Poster */}
          <Box
            sx={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
              mb: 4,
            }}
          >
            <Box
              component="img"
              src={
                movie.poster_path
                  ? `${IMAGE_BASE_URL}${movie.poster_path}`
                  : "https://via.placeholder.com/500x750?text=No+Poster"
              }
              alt={movie.title}
              sx={{
                width: "100%",
                maxWidth: 320,
                display: "block",
                borderRadius: 3,
                boxShadow: 4,
              }}
            />
          </Box>

          {/* Movie Information */}
          <Box>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
                mb: 1,
                fontSize: { xs: "2rem", md: "3rem" },
                textAlign: { xs: "center", md: "left" },
              }}
            >
              {movie.title}
            </Typography>

            <Typography
              color="text.secondary"
              sx={{
                mb: 2,
                textAlign: { xs: "center", md: "left" },
              }}
            >
              {releaseYear} • ⭐{" "}
              {movie.vote_average?.toFixed(1)}
            </Typography>

            {/* Genres */}
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: { xs: "center", md: "flex-start" },
                gap: 1,
                mb: 3,
              }}
            >
              {movie.genres?.map((genre) => (
                <Chip
                  key={genre.id}
                  label={genre.name}
                  variant="outlined"
                />
              ))}
            </Box>

            {/* Overview */}
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                mb: 1,
              }}
            >
              Overview
            </Typography>

            <Typography
              color="text.secondary"
              sx={{
                lineHeight: 1.8,
                mb: 4,
              }}
            >
              {movie.overview || "No overview available."}
            </Typography>

            {/* Buttons */}
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: 2,
              }}
            >
              <Button
                variant="contained"
                onClick={() => toggleFavorite(movie)}
              >
                {isFavorite(movie.id)
                  ? "Remove from Favorites"
                  : "Add to Favorites"}
              </Button>

              {trailer && (
                <Button
                  variant="outlined"
                  component="a"
                  href={`https://www.youtube.com/watch?v=${trailer.key}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Watch Trailer
                </Button>
              )}
            </Box>

            {/* Cast */}
            {movie.credits?.cast?.length > 0 && (
              <Box sx={{ mt: 5 }}>
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 700,
                    mb: 2,
                  }}
                >
                  Cast
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 1,
                  }}
                >
                  {movie.credits.cast
                    .slice(0, 10)
                    .map((actor) => (
                      <Chip
                        key={actor.id}
                        label={actor.name}
                      />
                    ))}
                </Box>
              </Box>
            )}
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default MovieDetails;