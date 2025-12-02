import { useReducer } from 'react';
import { wishlistDataReducer } from './Reducer.jsx';
const BucketListReducer = ({ dispatch }) => {
  const [wishlistData, dispatchWishlistData] = useReducer(wishlistDataReducer, {
    title: '',
    by: ''
  });
  const handleChange = (e) => {
    e.preventDefault();
    dispatchWishlistData({
      type: 'INPUT_TEXT',
      payload: {
        field: e.target.name,
        value: e.target.value
      }
    });

  };
  const submitForm = (e) => {
    e.preventDefault();
    dispatch({
      type: 'ADD_WISH',
      payload: wishlistData
    });
    
  };
  return (
    <div>
      <input type="text" name='title' placeholder='Enter Your Work' onChange={handleChange} />
      <input type="date" name='by' onChange={handleChange} />
      <button onClick={submitForm}>Add</button>
    </div>
  );
};
export default BucketListReducer;