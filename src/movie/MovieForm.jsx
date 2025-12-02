import { useState } from 'react';
import { selectStyle, inputStyle, formStyle } from './style.jsx';


const MovieForm = ({ addMovie }) => {
  const [movieData, setMovieData] = useState({
    title: '',
    ott: ''
  });

  const submitForm = (e) => {

    if (!movieData?.title.trim() || !movieData?.ott) return;
    addMovie(movieData);
    setMovieData({ ...movieData, title: "", ott: "" });
  };
  const handleChanged = (e) => {
    const key = e.target.name;
    const value = e.target.value;

    setMovieData({ ...movieData, [key]: value });

  };
  return (
    <form action="" style={{ ...formStyle }} onSubmit={submitForm}>
      <input type="text" style={{ ...inputStyle }} placeholder="Enter Your Movie" name="title" value={movieData?.title} onChange={handleChanged} />
      <select name="ott" id="" style={{ ...selectStyle }} value={movieData?.ott} onChange={handleChanged} >
        <option value="">OTT</option>
        <option value="NetFlix">NetFlix</option>
        <option value="Amazon Prime">Amazon Prime</option>
        <option value="Bongo">Bongo</option>
        <option value="Chorki">Chorki</option>
      </select>
      <button type='submit' style={{
        padding: 4,
        width: 70,
        backgroundColor: '#0046FF',
        borderWidth: 0,
        borderRadius: 3,
        fontStyle: 'bold',
        fontSize: 20,
        color: 'white',
      }}>Add</button>
    </form>
  )
};



export default MovieForm;