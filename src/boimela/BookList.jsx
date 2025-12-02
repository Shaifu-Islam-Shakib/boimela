
import BookRow from './BookRow.jsx';


const BookList = ({ searchTerm, books,onFeatureBook }) => {
  
  let row = [];

  books.forEach((book) => {
    if (book.title.toLowerCase().indexOf(searchTerm.toLowerCase()) === -1) {
      return;
    }
    row.push(<BookRow key={book.id} book={book} onFeatureBook={onFeatureBook} />)

  })

  return (
    <div>{row}</div>
  )
  /*return (

    <ul style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'column',
      width: '70%'
    }}>
      {
        books.map((book) => (
          <li key={book.id} style={{
            listStyle: 'none',
            width: "100%",
            borderWidth: 1,
            borderColor: 'white',
            borderStyle: 'solid',
            margin: 0

          }}>
            <BookRow book={book} />
          </li>
        ))
      }
    </ul>
  )*/
};
export default BookList