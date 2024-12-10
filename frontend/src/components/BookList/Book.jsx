import { BsBookmarkStar } from 'react-icons/bs';

function Book({ title, author, i }) {
  return (
    <li>
      <div className="book-info">
        {++i}. {title} by <strong>{author}</strong>
        <BsBookmarkStar className="star-icon" />
      </div>
    </li>
  );
}

export default Book;
