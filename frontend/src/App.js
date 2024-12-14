import BookList from './components/BookList/BookList';
import AddBookForm from './components/BookForm/AddBookForm';
import Filter from './components/Filter/Filter';
import Error from './components/error/Error';
import './App.css';
function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Book Library App</h1>
      </header>
      <main className="app-main">
        <div className="app-left-column">
          <AddBookForm />
        </div>
        <div className="app-right-column">
          <Filter />
          <BookList />
        </div>
      </main>
      <Error />
    </div>
  );
}

export default App;
