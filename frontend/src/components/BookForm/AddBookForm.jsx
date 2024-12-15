import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { FaSpinner } from 'react-icons/fa';
import { addBook, fetchBook } from '../../redux/slices/bookSlice';
import booksData from '../data/books.json';
import createBookWithId from '../utils/createBookWithId';
import './BookForm.css';
import { setError } from '../../redux/slices/errorSlice';

function AddBookForm() {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();

  function handleSubmit(e) {
    e.preventDefault();
    if (title && author) {
      //dispatch action
      dispatch(addBook(createBookWithId({ title, author }, 'manual')));
      setTitle('');
      setAuthor('');
    } else {
      dispatch(setError('You must fill title and author'));
    }
  }

  function addRandomBook() {
    const book = booksData[Math.floor(Math.random() * booksData.length)];
    dispatch(addBook(createBookWithId(book, 'random')));
  }

  async function addRandomBookApi() {
    try {
      setIsLoading(true);
      await dispatch(fetchBook('http://localhost:4000/random-book-delayed'));
    } finally {
      setIsLoading(false);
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
        <button type="button" onClick={addRandomBook}>
          Add Random
        </button>
        <button type="button" onClick={addRandomBookApi} disabled={isLoading}>
          {isLoading ? (
            <>
              <span>Loading Book...</span>
              <FaSpinner className="spinner" />
            </>
          ) : (
            'Add Random Book via Api'
          )}
        </button>
      </form>
    </div>
  );
}

export default AddBookForm;
