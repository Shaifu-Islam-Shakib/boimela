import PropTypes from 'prop-types';
import { Star } from 'lucide-react';
const FeatureBook = ({ book, onFeatureBook }) => {
  
  return (
    <button style={{ backgroundColor: 'black', border: 0 }}
      onClick={() => onFeatureBook(book.id)}
    >
      <Star color={book.featured ? 'green' : 'white'} style={{
        backgroundColor: 'black',
      }} />
    </button>
  )
};

FeatureBook.PropTypes = {
  book: PropTypes.object.isRequired,
  onFeatureBook: PropTypes.func.isRequired
}
export default FeatureBook;