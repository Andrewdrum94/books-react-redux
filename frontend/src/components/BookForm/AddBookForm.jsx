import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addBookAction } from '../../redux/books/actionCreators';
import './BookForm.css';

function AddBookForm() {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const dispatch = useDispatch();

  function handleSubmit(e) {
    e.preventDefault();
    if (title && author) {
      const newBook = {
        title,
        author,
      };
      //dispatch action
      dispatch(addBookAction(newBook));
      setTitle('');
      setAuthor('');
    }
  }
  return (
    <div className="app-block book-form">
      <h2>Add a New Book</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Title: </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(el) => setTitle(el.target.value)}
          />
        </div>
        <div>
          <label htmlFor="author">Author: </label>
          <input
            type="text"
            id="author"
            value={author}
            onChange={(el) => setAuthor(el.target.value)}
          />
        </div>
        <button type="submit">Add Book</button>
        <button>Add Random</button>
        <button>Add Random Book via Api</button>
      </form>
    </div>
  );
}

export default AddBookForm;
