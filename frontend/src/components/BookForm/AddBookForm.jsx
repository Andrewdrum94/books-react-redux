import { useState } from 'react';
import './BookForm.css';

function AddBookForm() {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (title && author) {
      //dispatch action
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
        <button type="submit" onClick={(el) => console.log(el)}>
          Add Book
        </button>
        <button>Add Random</button>
        <button>Add Random Book via Api</button>
      </form>
    </div>
  );
}

export default AddBookForm;
