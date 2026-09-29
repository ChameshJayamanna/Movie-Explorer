import { useState } from "react";
import { TextField, Button, Box } from "@mui/material";
import { useMovies } from "../context/MovieContext";

const SearchBar = () => {
    const [query, setQuery] = useState(
        () => localStorage.getItem("lastSearch") || ""
    );

    const { handleSearch } = useMovies();

    const handleSubmit = (event) => {
        event.preventDefault();
        handleSearch(query);
    };

    return (
        <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                gap: 2,
                mb: 0,
            }}
        >
            <TextField
                fullWidth
                label="Search movies"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
            />

            <Button
                type="submit"
                variant="contained"
                sx={{
                    px: 4,
                    minWidth: { xs: "100%", sm: "120px" },
                }}
            >
                Search
            </Button>
        </Box>
    );
};

export default SearchBar;