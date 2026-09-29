import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Container,
    TextField,
    Button,
    Typography,
    Box,
    Paper,
} from "@mui/material";
import MovieIcon from "@mui/icons-material/Movie";

const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const handleSubmit = (event) => {
        event.preventDefault();

        if (!username.trim() || !password.trim()) {
            setError("Please enter your username and password.");
            return;
        }

        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("username", username);

        navigate("/");
    };

    return (
        <Box
            sx={{
                minHeight: "calc(100vh - 64px)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "background.default",
                px: 2,
                py: 5,
            }}
        >
            <Container maxWidth="sm">
                <Paper
                    elevation={0}
                    sx={{
                        maxWidth: 450,
                        mx: "auto",
                        p: { xs: 3, sm: 5 },
                        borderRadius: 4,
                        backgroundColor: "background.paper",
                        border: 1,
                        borderColor: "divider",
                    }}
                >
                    {/* Logo */}
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "center",
                            mb: 2,
                        }}
                    >
                        <MovieIcon
                            sx={{
                                fontSize: 52,
                            }}
                        />
                    </Box>

                    <Typography
                        variant="h4"
                        align="center"
                        sx={{
                            fontWeight: 800,
                            mb: 1,
                        }}
                    >
                        Welcome Back
                    </Typography>

                    <Typography
                        align="center"
                        color="text.secondary"
                        sx={{ mb: 4 }}
                    >
                        Sign in to explore your favorite movies
                    </Typography>

                    <Box component="form" onSubmit={handleSubmit}>
                        <TextField
                            fullWidth
                            label="Username"
                            margin="normal"
                            value={username}
                            onChange={(event) => {
                                setUsername(event.target.value);
                                setError("");
                            }}
                        />

                        <TextField
                            fullWidth
                            label="Password"
                            type="password"
                            margin="normal"
                            value={password}
                            onChange={(event) => {
                                setPassword(event.target.value);
                                setError("");
                            }}
                        />

                        {error && (
                            <Typography
                                color="error"
                                variant="body2"
                                sx={{ mt: 1 }}
                            >
                                {error}
                            </Typography>
                        )}

                        <Button
                            fullWidth
                            type="submit"
                            variant="contained"
                            size="large"
                            sx={{
                                mt: 3,
                                py: 1.4,
                                borderRadius: 2,
                                fontWeight: 700,
                            }}
                        >
                            Login
                        </Button>
                    </Box>
                </Paper>
            </Container>
        </Box>
    );
};

export default Login;