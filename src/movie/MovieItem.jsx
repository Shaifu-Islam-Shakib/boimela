import ReactStars from 'react-stars';
import { liStyle, toggleBtn, removeBtn } from './style.jsx';
const MovieItem = ({ movie, rateMovie, toggleWatch,deletMovie}) => {

  const ratingChanged = (newRating) => {
    rateMovie(movie.id, newRating);
  };
  return (
    <li key={movie.id} style={{ ...liStyle }}>
      <span style={{
        textDecorationLine: `${movie.watched ? 'line-through' : ""
          }`,
        textDecorationColor: 'gray',
        textDecorationStyle: 'solid',
        
      }}>
        {movie.title} on {movie.ott} {movie.rating && `✴️${movie.rating}/5`}
      </span>
      <div style={{
        display: 'flex',
        gap: 15
      }}>
        <ReactStars
          count={5}
          onChange={ratingChanged}
          size={24}
          value={movie?.rating}
          color2={'#ffd700'}
        />
        <button style={{ ...toggleBtn }} onClick={() => toggleWatch(movie.id)}>{movie.watched ? 'Unwatched' : 'Watched'}</button>
        <button style={{ ...removeBtn }} onClick={() => deletMovie(movie.id)}>Remove</button>
      </div>

    </li>
  )
};
export default MovieItem;