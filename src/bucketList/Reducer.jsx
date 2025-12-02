const wishlistDataReducer = (state, action) => {

  switch (action.type) {
    case 'INPUT_TEXT':

      return { ...state, [action.payload.field]: action.payload.value };

    default:
      return state;
  }

};
const wishlistReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_WISH':
      {
        const newWish = { ...action.payload, id: crypto.randomUUID(), idDone: false };
        return [...state, newWish];
      }
    default:
      // default body
      return state;
  }
};
export { wishlistDataReducer, wishlistReducer };