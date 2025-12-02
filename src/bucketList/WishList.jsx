import DisplayWishList from './DisplayWishList.jsx'
const WishList = ({ wishlists }) => {
  return (
    <div>
      <ul>
        {wishlists.map(wishlist => <DisplayWishList wishlist={wishlist} />)}
      </ul>
    </div>
  );
};
export default WishList;