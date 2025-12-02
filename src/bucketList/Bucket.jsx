import { useReducer, useState } from 'react';
import Header from './Header.jsx';
import WishList from './WishList.jsx';
import Form from './Form.jsx';
import BucketListReducer from './BucketListReducer.jsx';
import { wishlistReducer } from './Reducer.jsx';
const Bucket = () => {

  const [wishlist, dispatch] = useReducer(wishlistReducer, []);
  
  /*const addWishlist = ({ title, by }) => {
    const newWishList = {
      id: crypto.randomUUID(),
      title,
      by,
      complete: false
    };
    setWishlists([...wishLists, newWishList]);

  };*/
  return (
    <div style={{
      padding: 0,
      margin: 0,
    }}>
      <Header />
      <BucketListReducer dispatch={dispatch} />
      <WishList wishlists={wishlist} />
    </div>
  );
};
export default Bucket;



