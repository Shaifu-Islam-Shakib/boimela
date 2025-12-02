import PropTypes from 'prop-types';
const Search = ({ searchTerm, onSearchTerm }) => {
  return (
    <>
      <form>
        <input
          type="text"
          placeholder="search books here..."
          value={searchTerm}
          onChange={(event) => onSearchTerm(event.target.value)}
          style={{
            width: '90%',
            marginLeft: 12,
            marginBottom: 20,
            padding: 7,
            fontSize: 15,
            outline: 0
          }}

        />
      </form>

    </>
  )
};
Search.PropTypes = {
  searchTerm: PropTypes.string.isRequired,
  onSearchTerm: PropTypes.func.isRequired
}
export default Search