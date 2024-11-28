import './App.css';
import BookList from './components/BookList/BookList';
import AddBookForm from './components/BookForm/AddBookForm';
import Filter from './components/Filter/Filter';

function App() {
  return (
    <div className="App">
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
    </div>
  );
}

export default App;
