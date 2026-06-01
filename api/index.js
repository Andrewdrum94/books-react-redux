import express from 'express';
import cors from 'cors';
import bookData from './data/books.json' with {type: 'json'};
import { main } from './data/db.js';
const app = express();

app.use(cors());

main().catch((error) => console.log(error));

function getRandomBook() {
  const randomIndex = Math.floor(Math.random() * bookData.length);
  const randomBook = bookData[randomIndex];
  return randomBook;
}

app.get('/random-book', (req, res) => {
  res.json(getRandomBook());
});

app.get('/random-book-delayed', (req, res) => {
  setTimeout(() => {
    res.json(getRandomBook());
  }, 3000);
});

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`Server is started on port ${port}`);
});

// nodemon позволяет автоматически перезапускать сервер при изменениях в приложении
