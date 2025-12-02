const DisplayWishList = ({ wishlist }) => {
  return (
    <li>
      <span>{wishlist.title}</span>
      <h4>{wishlist.by}</h4>
    </li>
  );
};
export default DisplayWishList;