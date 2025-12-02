import { useState } from 'react';
const Form = ({ addWishlist }) => {
  const [wishlistData, setWishlistData] = useState({
    title: "",
    by: ""
  });
  const handleWish = (e) => {
    const key = e.target.name;
    const value = e.target.value;
    setWishlistData({ ...wishlistData, [key]: value });
  };
  const submitForm = (e) => {
    e.preventDefault();
    if (!wishlistData?.title || !wishlistData?.by) return;
    addWishlist(wishlistData);
    setWishlistData({ ...wishlistData, title: '', by: "" });
  };
  return (
    <div>
      I want to do
      <input type="text" name='title' placeholder='Enter Your Work' onChange={handleWish} value={wishlistData?.title} />
      by
      <input type="date" name="by" value={wishlistData?.by} onChange={handleWish} />
      <button type='submit' onClick={submitForm}>Add</button>
    </div>
  );
};
export default Form;
