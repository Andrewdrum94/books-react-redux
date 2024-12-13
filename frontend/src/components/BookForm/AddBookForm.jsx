import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addBook, fetchBook } from '../../redux/slices/bookSlice';
import booksData from '../data/books.json';
import createBookWithId from '../utils/createBookWithId';
import './BookForm.css';

function AddBookForm() {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const dispatch = useDispatch();

  function handleSubmit(e) {
    e.preventDefault();
    if (title && author) {
      //dispatch action
      dispatch(addBook(createBookWithId({ title, author }, 'manual')));
      setTitle('');
      setAuthor('');
    }
  }

  function addRandomBook() {
    const book = booksData[Math.floor(Math.random() * booksData.length)];
    dispatch(addBook(createBookWithId(book, 'random')));
  }

  function addRandomBookApi() {
    dispatch(fetchBook());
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
        <button onClick={addRandomBook}>Add Random</button>
        <button onClick={addRandomBookApi}>Add Random Book via Api</button>
      </form>
    </div>
  );
}

export default AddBookForm;
