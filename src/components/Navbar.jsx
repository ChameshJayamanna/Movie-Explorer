import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Box,
    IconButton,
    Menu,
    MenuItem,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import MenuIcon from "@mui/icons-material/Menu";

const Navbar = () => {
    const navigate = useNavigate();
    const { mode, toggleTheme } = useTheme();

    const [anchorEl, setAnchorEl] = useState(null);

    const isLoggedIn = localStorage.getItem("isLoggedIn");
    const username = localStorage.getItem("username");

    const handleMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handleLogout = () => {
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("username");

        handleMenuClose();
        navigate("/login");
    };

    return (
        <AppBar
            position="sticky"
            elevation={0}
            sx={{
                backgroundColor: "background.paper",
                color: "text.primary",
                borderBottom: 1,
                borderColor: "divider",
            }}
        >
            <Toolbar
                sx={{
                    maxWidth: "1200px",
                    width: "100%",
                    mx: "auto",
                }}
            >
                <Typography
                    variant="h6"
                    component={Link}
                    to="/"
                    sx={{
                        flexGrow: 1,
                        color: "text.primary",
                        textDecoration: "none",
                        fontWeight: 700,
                        letterSpacing: "-0.5px",
                    }}
                >
                    🎬 Movie Explorer
                </Typography>

                {isLoggedIn && (
                    <>
                        {/* Desktop navigation */}
                        <Box
                            sx={{
                                display: { xs: "none", sm: "flex" },
                                alignItems: "center",
                                gap: 0.5,
                            }}
                        >
                            <Button
                                component={Link}
                                to="/"
                                sx={{
                                    color: "text.primary",
                                    fontSize: "0.9rem",
                                    fontWeight: 600,
                                    textTransform: "none",
                                    px: 1.5,
                                    borderRadius: 2,
                                    "&:hover": {
                                        backgroundColor: "action.hover",
                                    },
                                }}
                            >
                                Home
                            </Button>

                            <Button
                                component={Link}
                                to="/favorites"
                                sx={{
                                    color: "text.primary",
                                    fontSize: "0.9rem",
                                    fontWeight: 600,
                                    textTransform: "none",
                                    px: 1.5,
                                    borderRadius: 2,
                                    "&:hover": {
                                        backgroundColor: "action.hover",
                                    },
                                }}
                            >
                                Favorites
                            </Button>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                                sx={{
                                    mx: 1.5,
                                    fontSize: "0.85rem",
                                    fontWeight: 500,
                                }}
                            >
                                {username}
                            </Typography>

                            <IconButton
                                onClick={toggleTheme}
                                sx={{
                                    color: "text.primary",
                                    ml: 0.5,
                                }}
                                aria-label="toggle theme"
                            >
                                {mode === "light" ? (
                                    <Brightness4Icon />
                                ) : (
                                    <Brightness7Icon />
                                )}
                            </IconButton>

                            <Button
                                onClick={handleLogout}
                                sx={{
                                    color: "text.primary",
                                    fontSize: "0.9rem",
                                    fontWeight: 600,
                                    textTransform: "none",
                                    px: 1.5,
                                    borderRadius: 2,
                                    "&:hover": {
                                        backgroundColor: "action.hover",
                                    },
                                }}
                            >
                                Logout
                            </Button>
                        </Box>
                        {/* Mobile navigation */}
                        <Box
                            sx={{
                                display: { xs: "flex", sm: "none" },
                                alignItems: "center",
                            }}
                        >
                            <IconButton
                                onClick={toggleTheme}
                                sx={{ color: "text.primary" }}
                                aria-label="toggle theme"
                            >
                                {mode === "light" ? (
                                    <Brightness4Icon />
                                ) : (
                                    <Brightness7Icon />
                                )}
                            </IconButton>

                            <IconButton
                                onClick={handleMenuOpen}
                                sx={{ color: "text.primary" }}
                                aria-label="menu"
                            >
                                <MenuIcon />
                            </IconButton>

                            <Menu
                                anchorEl={anchorEl}
                                open={Boolean(anchorEl)}
                                onClose={handleMenuClose}
                            >
                                <MenuItem
                                    component={Link}
                                    to="/"
                                    onClick={handleMenuClose}
                                    sx={{ fontWeight: 500 }}
                                >
                                    Home
                                </MenuItem>

                                <MenuItem
                                    component={Link}
                                    to="/favorites"
                                    onClick={handleMenuClose}
                                    sx={{ fontWeight: 500 }}
                                >
                                    Favorites
                                </MenuItem>

                                <MenuItem
                                    onClick={handleLogout}
                                    sx={{ fontWeight: 500 }}
                                >
                                    Logout
                                </MenuItem>
                            </Menu>
                        </Box>
                    </>
                )}
            </Toolbar>
        </AppBar>
    );
};

export default Navbar;