import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';
import { addBookAction } from '../../redux/books/actionCreators';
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
      dispatch(addBookAction(createBookWithId({ title, author }, 'manual')));
      setTitle('');
      setAuthor('');
    }
  }

  function addRandomBook() {
    const book = booksData[Math.floor(Math.random() * booksData.length)];
    dispatch(addBookAction(createBookWithId(book, 'random')));
  }

  async function addRandomBookApi() {
    try {
      const res = await axios.get('http://localhost:4000/random-book');
      if (res?.data?.title && res?.data?.author) {
        dispatch(addBookAction(createBookWithId(res.data, 'API')));
      }
    } catch (error) {
      console.log('Error fetching random book', error.message);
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
        <button onClick={addRandomBook}>Add Random</button>
        <button onClick={addRandomBookApi}>Add Random Book via Api</button>
      </form>
    </div>
  );
}

export default AddBookForm;
