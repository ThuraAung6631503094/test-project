const express = require('express');
const app = express();
const port = 3000;

// Dummy data for books
const books = [
  { id: 1, title: 'Dune', author: 'Frank Herbert' },
  { id: 2, title: 'The Hobbit', author: 'J.R.R. Tolkien' }
];

// Basic middleware for parsing JSON
app.use(express.json());

// Basic route
app.get('/', (req, res) => {
  res.send('Hello World! Express server is running.');
});

// GET route to return all books as JSON
app.get('/books', (req, res) => {
  res.json(books);
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});