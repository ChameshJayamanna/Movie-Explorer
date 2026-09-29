import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { MovieProvider } from "./context/MovieContext";
import { FavoritesProvider } from "./context/FavoritesContext";
import { ThemeProvider } from "./context/ThemeContext";
import CssBaseline from "@mui/material/CssBaseline";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <ThemeProvider>
      <CssBaseline />
      <MovieProvider>
        <FavoritesProvider>
          <App />
        </FavoritesProvider>
      </MovieProvider>
    </ThemeProvider>
  </React.StrictMode>
);