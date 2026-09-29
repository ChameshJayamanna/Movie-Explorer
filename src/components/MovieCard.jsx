import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
} from "@mui/material";
import { Link } from "react-router-dom";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

const MovieCard = ({ movie }) => {
  const releaseYear = movie.release_date
    ? movie.release_date.substring(0, 4)
    : "N/A";

  return (
    <Card
      component={Link}
      to={`/movie/${movie.id}`}
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        textDecoration: "none",
        color: "text.primary",
        backgroundColor: "background.paper",
        borderRadius: 3,
        overflow: "hidden",
        border: 1,
        borderColor: "divider",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
        cursor: "pointer",

        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: 6,
        },
      }}
    >
      <CardMedia
        component="img"
        image={
          movie.poster_path
            ? `${IMAGE_BASE_URL}${movie.poster_path}`
            : "https://via.placeholder.com/500x750?text=No+Poster"
        }
        alt={movie.title}
        sx={{
          width: "100%",
          aspectRatio: "2 / 3",
          objectFit: "cover",
        }}
      />

      <CardContent
        sx={{
          flexGrow: 1,
          p: 2,
        }}
      >
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 700,
            lineHeight: 1.3,
            mb: 1,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {movie.title}
        </Typography>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography
            variant="body2"
            color="text.secondary"
          >
            {releaseYear}
          </Typography>

          <Typography
            variant="body2"
            sx={{
              fontWeight: 600,
            }}
          >
            ⭐ {movie.vote_average?.toFixed(1) || "N/A"}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default MovieCard;