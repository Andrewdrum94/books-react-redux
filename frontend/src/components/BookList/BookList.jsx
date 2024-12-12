import { BsBookmarkStar, BsBookmarkStarFill } from 'react-icons/bs';
import { useDispatch, useSelector } from 'react-redux';
import './BookList.css';
import { deleteBookAction, toggleBook } from '../../redux/books/actionCreators';

function BookList() {
  let books = useSelector((state) => state.books);
  const { titleFilter, authorFilter, favoriteFilter } = useSelector(
    (state) => state.filters
  );
  const dispatch = useDispatch();
  // switch(filters)
  if (titleFilter) {
    books = books.filter((book) => book.title.includes(titleFilter));
  }
  if (authorFilter) {
    books = books.filter((book) => book.author.includes(authorFilter));
  }
  if (favoriteFilter) {
    books = books.filter((book) => book.favorite);
  }

  function highlightMatch(text, filter) {
    if (!filter) return text;
    const regex = new RegExp(`(${filter})`, 'gi');
    return text.split(regex).map((fr, i) => {
      return fr.toLowerCase() === filter.toLowerCase() ? (
        <span key={i} className="highlight">
          {fr}
        </span>
      ) : (
        fr
      );
    });
  }
  return (
    <div className="app-block book-list">
      <h2>Book List</h2>
      {books.length === 0 ? (
        <h2>Net knig</h2>
      ) : (
        <ul className="book-info">
          {books.map((book, i) => (
            <li key={book.id}>
              <div className="book-info">
                {++i}. {highlightMatch(book.title, titleFilter)} by{' '}
                <strong>{highlightMatch(book.author, authorFilter)}</strong> (
                {book.source})
              </div>
              <div className="book-actions">
                {!book.favorite ? (
                  <BsBookmarkStar
                    className="star-icon"
                    onClick={(e) => {
                      dispatch(toggleBook(book.id));
                    }}
                  />
                ) : (
                  <BsBookmarkStarFill
                    className="star-icon"
                    onClick={() => dispatch(toggleBook(book.id))}
                  />
                )}

                <button onClick={() => dispatch(deleteBookAction(book.id))}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default BookList;
