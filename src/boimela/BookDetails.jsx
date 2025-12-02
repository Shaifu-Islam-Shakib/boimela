import PropTypes from 'prop-types';
const BookDetails = ({ title, author }) => {
  
  return (
    <div style={{

    }}>
      <h2>Title: {title}</h2>
      <h4>Author: {author}</h4>
    </div>
  )
};

BookDetails.PropTypes = {
  title: PropTypes.string.isRequired,
  author: PropTypes.string.isRequired
}
export default BookDetails;