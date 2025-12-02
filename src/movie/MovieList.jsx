import MovieItem from './MovieItem';
const MovieList = ({ movies, rateMovie, toggleWatch, deletMovie }) => {

  return (
    <div>
      {
        movies.length === 0 ? (
          <p>No Movie to watch</p>
        ) : (
          <ul>
            {
              movies.map((movie) => (
                <MovieItem movie={movie} rateMovie={rateMovie} toggleWatch={toggleWatch} deletMovie={deletMovie} />
              ))
            }
          </ul>
        )
      }
    </div>
  )
};
export default MovieList;