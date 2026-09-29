# Movie Explorer

A responsive movie discovery web application built with React and the TMDb API. Users can search for movies, explore trending films, view detailed movie information, watch trailers, and save their favorite movies locally.

## Features

* User login interface
* Trending movies from TMDb
* Movie search
* Load More pagination for search results
* Movie posters, titles, release years, and ratings
* Detailed movie information
* Movie overview and genres
* Cast information
* YouTube trailer links
* Add/remove movies from favorites
* Favorites persisted using `localStorage`
* Last searched movie persisted using `localStorage`
* Light and dark mode
* Responsive mobile-first interface
* Graceful API error handling
* Responsive navigation with mobile menu

## Tech Stack

* React
* React Router
* Material UI (MUI)
* Axios
* React Context API
* TMDb API
* JavaScript
* CSS-in-JS using MUI `sx`
* LocalStorage

## Project Structure

```text
src/
├── components/
│   ├── MovieCard.jsx
│   ├── Navbar.jsx
│   ├── ProtectedRoute.jsx
│   └── SearchBar.jsx
│
├── context/
│   ├── FavoritesContext.jsx
│   ├── MovieContext.jsx
│   └── ThemeContext.jsx
│
├── pages/
│   ├── Favorites.jsx
│   ├── Home.jsx
│   ├── Login.jsx
│   └── MovieDetails.jsx
│
├── services/
│   └── tmdbApi.js
│
├── App.js
└── index.js
```

## Getting Started

### Prerequisites

Make sure you have the following installed:

* Node.js
* npm

### Installation

Clone the repository and navigate to the project directory:

```bash
git clone <your-gitlab-repository-url>
cd movie-explorer
```

Install the dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
REACT_APP_TMDB_ACCESS_TOKEN=your_tmdb_read_access_token
```

A `.env.example` file is included as a reference.

Replace `your_tmdb_read_access_token` with your TMDb API Read Access Token.

> Never commit your actual `.env` file or API token to the repository.

### Run the Application

Start the development server:

```bash
npm start
```

The application will be available at:

```text
http://localhost:3000
```

## TMDb API

This application uses the [TMDb API](https://developer.themoviedb.org/docs) to retrieve movie information.

The application uses TMDb for:

* Trending movies
* Movie search
* Movie details
* Genres
* Cast information
* YouTube trailer information

The TMDb API Read Access Token is provided through an environment variable.

## State Management

The application uses the React Context API for shared application state.

### MovieContext

Manages:

* Trending movies
* Search results
* Search query
* Search pagination
* Loading states
* API errors
* Infinite scrolling

### FavoritesContext

Manages:

* Favorite movies
* Adding/removing favorites
* Favorite status
* LocalStorage persistence

### ThemeContext

Manages:

* Light/dark mode
* Theme persistence using LocalStorage

## LocalStorage

The application stores selected client-side information using browser `localStorage`:

* `isLoggedIn` - login state
* `username` - logged-in username
* `lastSearch` - last searched movie
* `favorites` - saved favorite movies
* `themeMode` - selected theme

## Application Routes

| Route        | Description                      |
| ------------ | -------------------------------- |
| `/login`     | User login interface             |
| `/`          | Trending movies and movie search |
| `/movie/:id` | Movie details                    |
| `/favorites` | Saved favorite movies            |

Protected application routes require the user to be logged in.

## Login

The login functionality is implemented as a frontend demonstration because the assignment does not require a backend authentication system.

The entered username is stored locally and the user is redirected to the movie explorer after submitting valid non-empty credentials.

No real user authentication or password validation is performed.

## Responsive Design

The application follows a mobile-first responsive approach using Material UI.

The interface adapts to different screen sizes, including:

* Desktop
* Tablet
* Mobile

The navigation bar changes to a mobile menu on smaller screens.

## Deployment

The application can be deployed using platforms such as Vercel or Netlify.

When deploying, add the following environment variable to the hosting platform:

```text
REACT_APP_TMDB_ACCESS_TOKEN
```

Use the TMDb Read Access Token as its value.

## Future Improvements

Possible future enhancements include:

* Movie genre filters
* Year and rating filters
* Advanced movie sorting
* Dedicated user authentication backend
* User accounts with cloud-based favorites
* Movie recommendations

## License

This project was created as a development assignment.
