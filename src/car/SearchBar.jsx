const SearchBar = ({searchTerm,onSearchTerm}) => {
  return (
    <form action="">
      <input style={{
        padding: 8,
        fontSize: 13,
        outlineWidth: 0,
        marginBottom: 15,
        marginTop: 5,
        borderRadius: 8,
        width: '95%',
      }} type="text" 
      value = {searchTerm}
      placeholder='Search car here...'
      onChange={(e) => onSearchTerm(e.target.value) }
      />
    </form>
  );
};
export default SearchBar;