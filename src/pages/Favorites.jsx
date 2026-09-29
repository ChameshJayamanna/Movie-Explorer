import {
  Container,
  Typography,
  Box,
  Paper,
  Button,
} from "@mui/material";
import MovieIcon from "@mui/icons-material/Movie";
import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import MovieCard from "../components/MovieCard";

const Favorites = () => {
  const { favorites } = useFavorites();

  return (
    <Box
      sx={{
        minHeight: "calc(100vh - 64px)",
        backgroundColor: "background.default",
        py: { xs: 4, md: 6 },
      }}
    >
      <Container maxWidth="xl">
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            mb: 4,
          }}
        >
          My Favorites
        </Typography>

        {favorites.length === 0 ? (
          <Paper
            elevation={0}
            sx={{
              maxWidth: 600,
              mx: "auto",
              p: { xs: 4, md: 6 },
              textAlign: "center",
              borderRadius: 4,
              backgroundColor: "background.paper",
              border: 1,
              borderColor: "divider",
            }}
          >
            <MovieIcon
              sx={{
                fontSize: 70,
                mb: 2,
              }}
            />

            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                mb: 1,
              }}
            >
              No Favorites Yet
            </Typography>

            <Typography
              color="text.secondary"
              sx={{
                mb: 4,
                lineHeight: 1.7,
              }}
            >
              Movies you add to your favorites will appear here.
              Start exploring and find something you love.
            </Typography>

            <Button
              component={Link}
              to="/"
              variant="contained"
              size="large"
              sx={{
                px: 4,
                borderRadius: 2,
                fontWeight: 700,
              }}
            >
              Explore Movies
            </Button>
          </Paper>
        ) : (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "repeat(2, 1fr)",
                sm: "repeat(3, 1fr)",
                xl: "repeat(4, 1fr)",
              },
              gap: { xs: 2, sm: 3 },
            }}
          >
            {favorites.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
              />
            ))}
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default Favorites;