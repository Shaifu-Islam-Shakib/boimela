import BookDetails from './BookDetails.jsx';
import FeatureBook from './FeatureBook.jsx';
import PropTypes from 'prop-types';


const BookRow = ({ book, onFeatureBook }) => {

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
    }}>
      <BookDetails title={book.title} author={book.author} />
      <FeatureBook book ={book} onFeatureBook={onFeatureBook} />
    </div>
  );
};

BookRow.PropTypes = {
  book: PropTypes.shape({
    title: PropTypes.string.isRequired,
    author: PropTypes.string.isRequired
  }).isRequired
}
export default BookRow;