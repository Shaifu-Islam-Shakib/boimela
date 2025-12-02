import Header from './Header.jsx';
import MovieForm from './MovieForm.jsx';
import MovieList from './MovieList.jsx';
import Filter from './Filter.jsx';
import { useState } from 'react';
const Movie = () => {
  const [movies, setMovies] = useState([]);
  const [filter, setFilter] = useState('all');

  const addMovie = ({ title, ott }) => {
    const newMovie = {
      id: crypto.randomUUID(),
      title,
      ott,
      rating: 3,
      watched: false
    };
    setMovies([...movies, newMovie]);
  };
  const rateMovie = (id, rating) => {
    setMovies(movies.map((movie) => movie.id === id ? { ...movie, rating } : movie));
  };
  const toggleWatch = (id) => {
    setMovies(movies.map((movie) => movie.id === id ? { ...movie, watched: !movie.watched } : movie));
  };
  const deletMovie = (id) => {
    setMovies(movies.filter(movie => movie.id !== id));
  };

  const filterMovies = movies.filter((movie) => {
    if (filter === 'watched') return movie.watched;
    if (filter === 'unwatched') return !movie.watched;
    if (filter=== 'all') return movie;
  });
  return (
    <>
      <Header />
      <MovieForm addMovie={addMovie} />
      <Filter onSetFilter={setFilter} />
      <MovieList movies={filterMovies} rateMovie={rateMovie} toggleWatch={toggleWatch} deletMovie={deletMovie} />
    </>
  );
};
export default Movie;