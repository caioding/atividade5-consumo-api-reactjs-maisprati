
# OMDb Movie Search React App

A React application that allows users to search for movies using the OMDb API, view detailed information, and manage a list of favorite movies. The project demonstrates modern React development with routing, API consumption, localStorage persistence, and user-friendly error/loading handling.

## Features

- **Movie Search Page**: Search for movies by title. Results display poster, title, year, and a button to view details.
- **Pagination**: Navigate through multiple pages of search results.
- **Movie Details Page**: View complete information about a selected movie, including director, cast, plot, and rating.
- **Favorites List**: Add or remove movies from your favorites. Favorites are saved in localStorage and persist between sessions.
- **Error & Loading Handling**: Loading indicators and error messages are shown as needed for a smooth user experience.

## Technologies Used

- React (with functional components and hooks)
- TypeScript
- React Router DOM
- OMDb API

## Getting Started

1. **Clone the repository:**
	```bash
	git clone <repository-url>
	cd <project-folder>
	```
2. **Install dependencies:**
	```bash
	npm install
	```
3. **Start the development server:**
	```bash
	npm start
	```
4. **Open your browser:**
	Visit `http://localhost:3000` to use the app.

## OMDb API Key

This project uses a demo OMDb API key. For production use, please obtain your own key from [OMDb API](http://www.omdbapi.com/apikey.aspx).

## Project Structure

- `src/`
  - `App.tsx` — Main app with routing
  - `components/`
	 - `MovieList.tsx` — Movie search results and pagination
	 - `MovieDetails.tsx` — Detailed movie info
	 - `Favorites.tsx` — Favorite movies list
	 - `SearchBar.tsx` — Search input
	 - `Pagination.tsx` — Pagination controls

## License

This project is for educational purposes.

---

Feel free to contribute or suggest improvements!
